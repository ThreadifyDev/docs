// Mintlify's language menu uses syntax names. For variants with the same
// syntax, use the named choices instead and let Mintlify manage the code,
// clipboard, language persistence and synchronization.
(() => {
  const sdkNames = new Map([['javascript', 'JavaScript'], ['go', 'Go'], ['python', 'Python']])

  const tabList = [
    '.code-group [role="tablist"]',
    '[data-component-item="code-block-tabs"]',
    '.example-variants[role="tablist"]',
  ].join(', ')
  const pickers = new WeakMap()

  function enhance(list) {
    if (!list?.isConnected) return
    const active = pickers.get(list)
    if (active && active.picker === list.previousElementSibling) {
      active.sync()
      return
    }
    // Mintlify may replace just the tab list, leaving the old control in place.
    if (list.previousElementSibling?.classList.contains('example-picker')) {
      list.previousElementSibling.remove()
    }
    const tabs = () => [...list.querySelectorAll('[role="tab"]')]
    const choices = tabs()
    const names = choices.map(tab => tab.textContent.trim())
    if (names.length < 2 || names.includes('') || new Set(names).size !== names.length) return

    const picker = document.createElement('span')
    picker.className = 'example-picker'
    const icon = document.createElement('span')
    icon.setAttribute('aria-hidden', 'true')
    const select = document.createElement('select')
    select.setAttribute('aria-label', names.every(name => sdkNames.has(name))
      ? 'Select language' : 'Select example')
    names.forEach((name, i) => select.add(new Option(sdkNames.get(name) ?? name, String(i))))

    function sync() {
      const current = tabs()
      const index = current.findIndex(tab => tab.getAttribute('aria-selected') === 'true')
      if (index < 0) return
      select.selectedIndex = index
      const image = current[index].querySelector('svg, img')
      icon.replaceChildren(...(image ? [image.cloneNode(true)] : []))
    }

    select.addEventListener('change', () => tabs()[select.selectedIndex]?.click())
    picker.append(icon, select)
    sync()
    list.before(picker)
    pickers.set(list, { picker, sync })
  }

  // The selected language can remount the install and run groups together.
  // Only inspect affected lists and newly inserted subtrees.
  const observer = new MutationObserver(changes => {
    const changed = new Set()
    for (const change of changes) {
      if (change.target.closest('.example-picker')) continue
      const list = change.target.closest(tabList)
      if (list) changed.add(list)
      if (change.type !== 'childList') continue
      for (const node of change.addedNodes) {
        if (node.nodeType !== 1 || node.classList.contains('example-picker')) continue
        if (node.matches(tabList)) changed.add(node)
        node.querySelectorAll(tabList).forEach(item => changed.add(item))
      }
    }
    changed.forEach(enhance)
  })
  observer.observe(document.documentElement, {
    subtree: true, childList: true, attributeFilter: ['aria-selected']
  })
  document.querySelectorAll(tabList).forEach(enhance)
})()
