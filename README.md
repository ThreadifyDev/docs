# Threadify Documentation

This directory contains the public Mintlify site. The sidebar and redirects live in `docs.json`.

## Writing a page

Choose one reader question. State the answer or outcome in the opening paragraph. Give someone who lands directly on the page enough context to finish the task.

- For a guide, list prerequisites, show the steps in order and end with an observable result. Keep warnings beside the action they affect.
- For a reference, name the SDK or runtime and symbol. Describe inputs, return values, limits and failure modes.
- For troubleshooting, start with the symptom, explain the cause and show how to verify the fix.

Link to separate topics where readers need an alternative or deeper detail. Keep the existing route when splitting a page and update links to any headings that move.

## Showing code

Keep examples visible. Use `<CodeGroup dropdown>` for alternative SDK languages. Give each block a short title describing the task or file. The language selector supplies the icon.

For choices such as two GraphQL queries or several login methods, use `<Tabs className="example-variants" sync={false}>`. Give each `<Tab>` a unique `title` and an `icon`. Keep just the syntax name on its code fence. `example-picker.js` presents these tabs as a dropdown, with the original tabs as a fallback. Turning off sync keeps a query or configuration choice from replacing the reader’s preferred SDK language.

Use a plain `<CodeGroup>` only for commands that should follow the SDK selection. In `quickstart.mdx`, the install and run commands use shell syntax and lowercase SDK labels (`javascript`, `go` and `python`) with icons. Test that switching any of the three selectors updates all three examples. Then switch query examples on the profile page and verify that your SDK choice survives.

For one snippet, use a descriptive title and icon on the fence. Put sequential steps in reading order so every required command is visible.

## Showing tables

Wrap each Markdown table in its own `<Accordion title="Profile fields and validation rules" icon="table" defaultOpen>` and `</Accordion>`. Give it a short, descriptive title distinct from the page headings and other tables. Leave a blank line before and after the table inside the accordion. Keep explanations, warnings and code examples outside so readers can collapse the table independently.

## Checking changes

Run `mint validate` and `mint broken-links` here. Preview with `mint dev` and check that each example opens on working code, that the selectors change the right blocks and that the expected result matches the example.
