"use strict";

/*
   New Perspectives on HTML5, CSS3, and JavaScript 6th Edition
   Tutorial 14
   Case Problem 4
   
   Filename: kg_stamps.js
   Author: JAAFAR
   Date: 05/02/2026  
   

*/

/*---- Added Methods ---*/


Event.prototype.elementX = function() {
   var rectObject = this.target.getBoundingClientRect();
   return this.clientX - rectObject.left;
};


Event.prototype.elementY = function() {
   var rectObject = this.target.getBoundingClientRect();
   return this.clientY - rectObject.top;
};
      

HTMLElement.prototype.removeChildren = function() {
   while (this.firstChild) {
      this.removeChild(this.firstChild);
   }   
};   

/* GAME STATE */
const Game = {
  shape: "stamp0",
  size: 100,
  opacity: 1,
  tool: "add",
  stamps: [],
  selected: null
};

/* STAMP */
class Stamp {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Game.size;
    this.opacity = Game.opacity;
    this.rotation = 0;

    this.el = document.createElement("img");
    this.el.src = "kg_" + Game.shape + ".png";

    this.el.style.position = "absolute";
    this.el.style.left = x + "px";
    this.el.style.top = y + "px";
    this.el.style.width = this.size + "px";
    this.el.style.opacity = this.opacity;

    // select stamp
    this.el.onclick = (e) => {
      e.stopPropagation();
      Game.selected = this;
    };

    document.getElementById("canvas").appendChild(this.el);
  }

  update() {
    this.el.style.left = this.x + "px";
    this.el.style.top = this.y + "px";
    this.el.style.width = this.size + "px";
    this.el.style.opacity = this.opacity;
    this.el.style.transform = `rotate(${this.rotation}deg)`;
  }

  remove() {
    this.el.remove();
    Game.stamps = Game.stamps.filter(s => s !== this);
    if (Game.selected === this) Game.selected = null;
  }
}

document.getElementById("canvas").onclick = function (e) {
  const x = e.offsetX;
  const y = e.offsetY;

  // ADD STAMP
  if (Game.tool === "add") {
    const stamp = new Stamp(x, y);
    Game.stamps.push(stamp);
    return;
  }

  const s = Game.selected;
  if (!s) return;

  // DELETE
  if (Game.tool === "delete") {
    s.remove();
  }

  // SIZE
  else if (Game.tool === "big") {
    s.size += 10;
  }
  else if (Game.tool === "small") {
    s.size = Math.max(10, s.size - 10);
  }

  // MOVE
  else if (Game.tool === "left") s.x -= 10;
  else if (Game.tool === "right") s.x += 10;
  else if (Game.tool === "up") s.y -= 10;
  else if (Game.tool === "down") s.y += 10;

  // ROTATE
  else if (Game.tool === "rotateL") s.rotation -= 10;
  else if (Game.tool === "rotateR") s.rotation += 10;

  // OPACITY
  else if (Game.tool === "fade") s.opacity = Math.max(0.1, s.opacity - 0.1);
  else if (Game.tool === "bright") s.opacity = Math.min(1, s.opacity + 0.1);

  s.update();
};


const toolMap = {
  addStamp: "add",
  removeStamp: "delete",
  enlargeStamp: "big",
  shrinkStamp: "small",
  moveLeft: "left",
  moveRight: "right",
  moveUp: "up",
  moveDown: "down",
  rotateLeft: "rotateL",
  rotateRight: "rotateR",
  lighten: "bright",
  darken: "fade",
};

Object.entries(toolMap).forEach(([id, tool]) => {
  document.getElementById(id).onclick = () => Game.tool = tool;
});

/* SHAPES */
for (let i = 0; i <= 15; i++) {
  document.getElementById("stamp" + i).onclick = () => {
    Game.shape = "stamp" + i;
  };
}

/* CLEAR ALL */
document.getElementById("garbage").onclick = function () {
  Game.stamps.forEach(s => s.remove());
  Game.stamps = [];
};