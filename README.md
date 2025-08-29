What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
Ans: getElementByID - Finds one element by its unique identity
     getElementsByClassName - Finds all elements with that class name 
     querySelector - it's actually a css selector which finds the first element that matches , it could be a id/class/tag.
     querySelectorAll - it's select the list of element by the name of that one particular css selector for all.


How do you create and insert a new element into the DOM?
Ans: By using createElement() method we can create an element into the DOM. On the other side appendChild() method is used for insert a new element in DOM.


What is Event Bubbling and how does it work?
Ans: it's a way to travel back to their parent. When you do something on an element (like click), the event first happens on that element, then moves up to its parent, grandparent, and so on.


What is Event Delegation in JavaScript? Why is it useful?
Ans: Event Delegation Instead of adding an event to each child elements, you add the event to their parent, and it handles events for all children.

Why it’s useful:
- Fewer event listeners--Better performance.
- Works for dynamically added elements--New children automatically get the event.


What is the difference between preventDefault() and stopPropagation() methods?
Ans: preventDefault() = stops default browser behavior.
     stopPropagation() = stops the event from moving up the DOM.
