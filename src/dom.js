export function element(tag, text, className) {
  const el = document.createElement(tag);
  if (text != null) el.textContent = text;
  if (className) el.className = className;
  return el;
}

export const get = (id) => document.getElementById(id);
export const offerRow =
  (box) =>
  (label, value, parent = box) => {
    const line = element("div"),
      b = element("b");
    b.textContent = value;
    line.append(label + " ", b);
    parent.append(line);
  };
