interface Widget {
  readonly id: number
}

const getIndex = (widgets: readonly Widget[], id: number): number => {
  for (const [i, widget] of widgets.entries()) {
    if (widget.id === id) {
      return i
    }
  }
  return -1
}

export const removeEditorWidget = <T extends Widget>(widgets: readonly T[], id: number): T[] => {
  const index = getIndex(widgets, id)
  const newWidgets = [...widgets.slice(0, index), ...widgets.slice(index + 1)]
  return newWidgets
}
