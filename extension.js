const vscode = require('vscode');

function activate(context) {

  let disposable = vscode.commands.registerCommand(
    'stackandrecursion.start',
        function () {

            const editor = vscode.window.activeTextEditor;

            if (!editor) {
                vscode.window.showErrorMessage(
                    'Open a recursion code file first'
                );
                return;
            }

            const code = editor.document.getText();

          
            let stackFrames = [];

            if (code.includes('fact(')) {

                stackFrames = [
                    'fact(3)',
                    'fact(2)',
                    'fact(1)',
                    'fact(0)'
                ];

            } else if (code.includes('fib(')) {

                stackFrames = [
                    'fib(5)',
                    'fib(4)',
                    'fib(3)',
                    'fib(2)',
                    'fib(1)'
                ];

            } else {

                vscode.window.showInformationMessage(
                    'No recursion detected'
                );

                return;
            }

            // SIMPLE complexity detection
            let complexity = 'O(n)';

            if (
                code.includes('fib(') &&
                code.includes('fib(n-2)')
            ) {
                complexity = 'O(2^n)';
            }

            // CREATE WEBVIEW PANEL
            const panel = vscode.window.createWebviewPanel(
                'recursionVisualizer',
                'Recursion Visualizer',
                vscode.ViewColumn.Beside,
                {
                    enableScripts: true
                }
            );

            // STACK HTML
            let stackHTML = '';

            stackFrames.forEach((frame) => {

                stackHTML += `
                    <div class="stack-box">
                        ${frame}
                    </div>
                `;
            });

            panel.webview.html = `
                <!DOCTYPE html>
                <html>

                <head>

                    <style>

                        body{
                            background:#0d1117;
                            color:white;
                            font-family:Arial;
                            padding:20px;
                        }

                        h1{
                            color:#58a6ff;
                        }

                        .stack-container{
                            display:flex;
                            flex-direction:column-reverse;
                            gap:10px;
                            margin-top:20px;
                        }

                        .stack-box{
                            background:#161b22;
                            border:2px solid #58a6ff;
                            padding:15px;
                            border-radius:10px;
                            font-size:18px;
                            animation: pop 0.5s ease;
                        }

                        .complexity{
                            margin-top:30px;
                            background:#21262d;
                            padding:15px;
                            border-radius:10px;
                            font-size:20px;
                        }

                        @keyframes pop{
                            from{
                                transform:scale(0.5);
                                opacity:0;
                            }

                            to{
                                transform:scale(1);
                                opacity:1;
                            }
                        }

                    </style>

                </head>

                <body>

                    <h1>
                        🚀 Recursion Stack Visualization
                    </h1>

                    <div class="stack-container">
                        ${stackHTML}
                    </div>

                    <div class="complexity">
                        ⚡ Time Complexity: ${complexity}
                    </div>

                </body>

                </html>
            `;
        }
    );

    context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = {
    activate,
    deactivate
};