---
name: dxe-simplicity-audit
description: "Find unnecessary layers, variants, or Make code while preserving layout, overrides, and behaviour."
license: MIT
---

# Simplicity audit

What would break if this went away? Start with the selected component, frames, or Make flow. Report findings first. Edit only when asked.

## In Design

Trace a representative instance back to its component. Check resizing, clipping, variable bindings, overrides, and prototype connections before recommending a cut. A wrapper that looks empty might own the scroll boundary or give a narrow instance room to wrap.

Try removing the wrapper in a copy when edits are requested. Compare the original and the copy at narrow and wide sizes, with a long label, a swapped icon, and any relevant state changes. Check that existing overrides survive. Keep the original if you cannot account for a dependency. Flag library consumers outside the file that you cannot inspect.

## In Make

Trace an interaction from input through state to the preview. Look for duplicated state, repeated measurements, and custom code the platform can handle. A width observer used only to change columns might give way to a container query. If it also sizes a chart, account for that consumer before proposing deletion. Exercise both sides of the breakpoint and check the chart after resizing. A still frame cannot establish runtime cost.

## Report

Rank findings by how often the issue occurs, what it costs, and the risk of changing it. Name the layer, variant, or code symbol, what you can remove, what depends on it, and the check that would catch a regression. Separate measured costs from suspected ones. Say which states you verified and which remain open.

## License notice

MIT License

Copyright (c) 2026 Karl Koch

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
