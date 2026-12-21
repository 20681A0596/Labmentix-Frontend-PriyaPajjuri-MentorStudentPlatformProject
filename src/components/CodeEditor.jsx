import Editor from "@monaco-editor/react";

function CodeEditor({ code, onChange }) {
    return (
        <div className="overflow-hidden rounded-xl border border-gray-300">
            <Editor
                height="450px"
                defaultLanguage="java"
                theme="vs-dark"
                value={code}
                onChange={(value) => onChange(value ?? "")}
                options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    automaticLayout: true,
                }}
            />
        </div>
    );
}

export default CodeEditor;