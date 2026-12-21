---
title: Tables
description: Table, with cells that span columns and rows, set widths, vertical alignment and floating beside text.
sidebar:
  order: 7
---

A table with cells that span several columns or rows, set widths and vertical alignment, which Markdown tables cannot do. Column widths fit the content, then shrink or stretch to the table's width.

![Table](/media/guideme-addons/table-tag.webp)

```
<Table>
<TableRow header>
<TableCell>Tier</TableCell>
<TableCell colspan="2">Stats</TableCell>
</TableRow>
<TableRow>
<TableCell rowspan="2" valign="middle">Iron</TableCell>
<TableCell width="30%">Speed</TableCell>
<TableCell>6</TableCell>
</TableRow>
<TableRow>
<TableCell>Durability</TableCell>
<TableCell>250</TableCell>
</TableRow>
</Table>
```

| `Table` attribute | Value | Default |
|---|---|---|
| `border` | Width and colour of the grid lines, such as `1 #555555`, or `0 #000000` for none | `1` and the table border colour |
| `cellPadding` | Padding inside every cell | `3` |
| `width` | Total width, in pixels or a percentage | the full page width |
| `fullWidth` | `{false}` lets the table shrink to its content | `{true}`, or `{false}` when floating |
| `float` | `left` or `right` puts the table to one side with the text after it wrapping around it | `none` |

| `TableRow` attribute | Value | Default |
|---|---|---|
| `header` | Bold text and a highlighted background | off |
| `background` | Background of every cell in the row | none |

A `TableCell` takes every `Box` attribute, and these:

| `TableCell` attribute | Value | Default |
|---|---|---|
| `colspan` | Columns the cell covers | `1` |
| `rowspan` | Rows the cell covers | `1` |
| `width` | Width of the cell's column, in pixels or a percentage | fitted to the content |
| `minWidth` | Narrowest the cell's column can get | none |
| `maxWidth` | Widest the cell's column can get | none |
| `valign` | `top`, `middle` or `bottom` | `top` |

## Width and column limits

`width` sets the table's total width. The columns fit their content first, then stretch or shrink to that width, and a column with `minWidth` or `maxWidth` stays inside its limits while the others take up the difference. `width` and the limits apply to the whole column, so set them on a cell that spans one column.

```
<Table width="70%">
<TableRow header>
<TableCell maxWidth="40">Ore</TableCell>
<TableCell minWidth="60">Found</TableCell>
</TableRow>
<TableRow>
<TableCell>Iron</TableCell>
<TableCell>Most layers, more in mountains</TableCell>
</TableRow>
</Table>
```

## Beside other content

`float="left"` or `float="right"` puts the table to one side, and the paragraphs after it wrap around it, the same as a floating `Image`. A floating table shrinks to its content unless it has a `width`. A table floated left and an image floated right leave the text running between them. End the text with `<br clear="all" />` when it is shorter than the table.

```
<Table float="left" width="45%">
...
</Table>

<Image src="images/sample.png" height="40" float="right" />

This text runs between the table and the image.<br clear="all" />
```

To line a table up with other blocks, put it in a `Box` with `direction="row"` and give it a `width`. A percentage is taken from the row's width.

```
<Box direction="row" gap="6" alignItems="center">
<Table width="50%">
...
</Table>
<Image src="images/sample.png" height="32" />
</Box>
```
