// Section class: renders a list of items inside a container
export default class Section {
  constructor({ items, renderer }, containerSelector) {
    this._items = items;
    this._renderer = renderer;
    this._container = document.querySelector(containerSelector);
  }

  // Public method: render every item with the renderer callback
  renderItems() {
    this._items.forEach((item) => {
      this._renderer(item);
    });
  }

  // Public method: add a ready element to the container
  addItem(element) {
    this._container.prepend(element);
  }
}
