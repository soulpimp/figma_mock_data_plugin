# Playground File Builder

The Figma Community listing can point to a public playground file. This folder contains a development-only plugin that builds that file in one run, with pre-named layers so visitors can try Custom JSON, batch generation, and table rows immediately.

The builder does not ship with the published plugin. It is a maintainer tool.

## Build the playground

1. In the Figma desktop app, create a new design file.
2. Go to **Plugins → Development → Import new plugin from manifest…**
3. Select `playground/manifest.json`.
4. Run **Plugins → Development → Mock Data Playground Builder**.
5. The plugin creates a `Mock Data Playground` frame on the current page and selects it.
6. Rename the page to `Playground` if you like, then save the file.

If a `Mock Data Playground` frame already exists on the page, the builder selects it instead of creating a duplicate.

## Publish the playground

1. Open the playground file in the Figma editor.
2. Click **Share** in the toolbar, choose **Publish to Community**, then click **Publish**.
3. Complete the Community details and publish. Free Community files can be duplicated by anyone; there is no separate duplication setting.
4. Copy the published file URL.
5. In the Mock Data Generator publish modal, paste the URL into **Playground file**.

### Listing copy

**Name:** Mock Data Generator Playground

**Description:**

> A hands-on playground for the Mock Data Generator plugin.
>
> Duplicate this file to test the plugin on prepared frames. Select a user card and apply the sample JSON to fill custom records, select a product card to batch-generate a grid, or select the data table to add realistic rows.
>
> Every layer is already named for the plugin's fields — `name`, `role`, `email`, `avatar`, `image`, `price`, `rating`, `id`, `amount`, `status`, and `date` — so each flow works immediately. Sample user and product JSON is included on the canvas.
>
> Install Mock Data Generator from the Figma Community, then open this file and follow the four steps on the first frame.

**Category:** UI kits or Design templates, whichever matches the Community options best.

**Tags:** `mock data`, `placeholder content`, `figma plugin`, `design tools`, `prototyping`.

## What is inside

The generated file has four sections:

| Section | What to try |
| --- | --- |
| **01 · Custom JSON — User cards** | Select all three user cards, open **Custom Data (JSON Array)**, paste `sample-users.json`, and click **Apply Custom JSON**. The three records fill the cards in order. |
| **02 · Batch generation — Product cards** | Select one product card, open **Batch Generation**, choose **Product Catalog**, set a quantity, and click **Batch Generate New Items**. The selected card is used as the blueprint. |
| **03 · Add rows — Data table** | Set **Single Template** to **Data Table** so the **Add Rows** button appears. Select the `Data Table` frame, then use **Batch Generation → Add Rows to Selected Table**. |
| **04 · Sample data** | Copy the user or product JSON directly from the canvas. The same arrays are in `sample-users.json` and `sample-products.json`. |

The gray avatar and product rectangles are intentional. They are replaced when the plugin loads the image URLs in the sample JSON.

## Layer names

The plugin matches record keys against layer names, case-insensitively and by substring.

### User card

| Layer name | Content |
| --- | --- |
| `avatar` | Image fill |
| `name` | Full name |
| `role` | Job title |
| `email` | Email address |

### Product card

| Layer name | Content |
| --- | --- |
| `image` | Product photo |
| `category` | Department or category |
| `name` | Product name |
| `price` | Formatted price |
| `rating` | Star rating |

### Data table

| Layer name | Content |
| --- | --- |
| `id` | Transaction ID |
| `amount` | Amount |
| `status` | Status |
| `date` | Date |

The table frame is named `Data Table`, the header is `Table Header`, and the sample row is `Table Row 1`. The Add Rows action looks for the last child whose name contains `row` and does not contain `header`.

## Sample JSON

Use the files in this folder:

- `sample-users.json` — three user records with DiceBear avatar URLs.
- `sample-products.json` — three product records with Picsum image URLs.

Both hosts are already in the plugin's network allowlist.

## Notes

- Run the builder in a fresh file. It creates content on the current page and does not delete existing layers.
- The builder does not make network requests.
- The generated playground uses Inter, the same font as the plugin's built-in templates. Inter ships with Figma.
- The playground is a normal Figma file. Edit the copy or styling before publishing if you want a different tone.
