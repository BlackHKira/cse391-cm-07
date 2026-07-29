function lineTotal(p) {
  return p.price * p.qty;
}

function inventoryValue(list) {
  return list.reduce(function (total, p) {
    return total + lineTotal(p);
  }, 0);
}

function stockLevel(qty) {
  if (qty >= 5) return "Du";
  if (qty >= 2) return "Sap het";
  return "Can nhap";
}

function findProductBySku(list, sku) {
  return list.find(function (p) {
    return p.sku === sku;
  });
}

function countByCategory(list, categoryId) {
  return list.filter(function (p) {
    return p.category_id === categoryId;
  }).length;
}

function getCategoryName(categoryId) {
  var found = categories.find(function (c) {
    return c.id === categoryId;
  });
  return found ? found.name : "";
}

function render(list) {
  var grid = document.querySelector(".cm-grid");
  grid.innerHTML = "";

  list.forEach(function (p) {
    var card = document.createElement("article");
    card.className = "cm-card";
    card.setAttribute("data-testid", "cm-product-row");
    card.setAttribute("data-sku", p.sku);

    var h3 = document.createElement("h3");
    h3.textContent = p.name;
    card.appendChild(h3);

    var cat = document.createElement("p");
    cat.className = "cm-card-cat";
    cat.textContent = getCategoryName(p.category_id);
    card.appendChild(cat);

    var price = document.createElement("p");
    price.className = "cm-card-price";
    price.textContent = p.price;
    card.appendChild(price);

    var badge = document.createElement("p");
    badge.className = "cm-stock";
    var level = stockLevel(p.qty);
    badge.textContent = level;
    badge.setAttribute("data-level", level);
    card.appendChild(badge);

    grid.appendChild(card);
  });

  var countEl = document.querySelector("[data-testid='cm-visible-count']");
  countEl.textContent = "Hien thi: " + list.length + " san pham";
}

console.log(inventoryValue(products));
console.log(stockLevel(10), stockLevel(3), stockLevel(1));

console.log(findProductBySku(products, "MN-02").name);
console.log(countByCategory(products, 2));

var statsSection = document.getElementById("stats");
var countP = document.createElement("p");
countP.textContent = "So san pham = " + products.length;
statsSection.appendChild(countP);

var valueP = document.createElement("p");
valueP.textContent = "Tong gia tri kho = " + inventoryValue(products);
statsSection.appendChild(valueP);

var catReport = categories.map(function (cat) {
  var filtered = products.filter(function (p) {
    return p.category_id === cat.id;
  });
  return {
    "Danh muc": cat.name,
    count: filtered.length,
    value: inventoryValue(filtered),
  };
});
console.table(catReport);

var currentList = products;
render(currentList);

document.getElementById("filter-cat").addEventListener("change", function () {
  var value = this.value;
  if (value === "all") {
    currentList = products;
  } else {
    currentList = products.filter(function (p) {
      return p.category_id === Number(value);
    });
  }
  render(currentList);
});

document.getElementById("sort-price").addEventListener("click", function () {
  render([].concat(currentList).sort(function (a, b) {
    return a.price - b.price;
  }));
});

document.querySelector(".cm-grid").addEventListener("click", function (e) {
  var card = e.target.closest(".cm-card");
  if (card) {
    console.log(card.dataset.sku);
  }
});
