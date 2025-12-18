# vsc_template
Visual Studio Code example/template





## Build 

To Build from root:
``` 
npm install
npm --prefix webview-ui install
npm run build
``` 


## Run

### Using Extension Development Host
Then in VS Code:

1. Open the webview-ui/ folder
2. Press F5 (Run → Start Debugging)
This launches an **Extension Development Host** window.
3. In that new window, open the Command Palette from **View** menu or (**Ctrl+Shift+P** / **Cmd+Shift+P**)
4. Run: **Hello: Open Screen**

### Watch mode while developing
In the terminal:
```
npm run watch
```

Then press **F5** to run the extension.
When you change React code, rebuilds happen; you may need to close/reopen the webview panel (or reload the window) to see changes.




## Package as vsix
In the terminal at the root:
```
npm run package
```

This will create a `.vsix` file 

