# Recursion Visualizer 🚀

Visualize recursion stack calls directly inside VS Code.

## Features

- Recursion stack visualization
- Function call tracking
- Time complexity analysis
- Easy recursion understanding

## How to Use

1. Open a recursion code file
2. Press Ctrl + Shift + P
3. Run:

Start Recursion Visualizer

## Example

```js
function fact(n){

   if(n===0){
      return 1;
   }

   return n * fact(n-1);
}

fact(3);