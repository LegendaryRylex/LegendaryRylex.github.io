---
title: Tables
description: Table, with cells that span columns and rows, column widths and vertical alignment.
sidebar:
  order: 7
---

A table with cells that span several columns or rows, fixed column widths and vertical alignment, which Markdown tables cannot do. Column widths fit the content, then shrink or stretch to the page.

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
| `fullWidth` | `{false}` lets the table shrink to its content | `{true}` |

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
| `valign` | `top`, `middle` or `bottom` | `top` |
