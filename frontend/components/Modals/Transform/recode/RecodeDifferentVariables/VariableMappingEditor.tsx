import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Variable } from "@/types/Variable";
import type { RecodeMapping } from "../Types";

interface VariableMappingEditorProps {
  recodeMappings: RecodeMapping[];
  selectedMappingIndex: number | null;
  onSelectMapping: (idx: number) => void;
  onUpdateMapping: (
    idx: number,
    field: "targetName" | "targetLabel",
    value: string
  ) => void;
  onRemoveMapping: (variable: Variable) => void;
}

const VariableMappingEditor: React.FC<VariableMappingEditorProps> = React.memo(
  ({
    recodeMappings,
    selectedMappingIndex,
    onSelectMapping,
    onUpdateMapping,
    onRemoveMapping,
  }) => {
    const [editName, setEditName] = useState("");
    const [editLabel, setEditLabel] = useState("");

    useEffect(() => {
      if (selectedMappingIndex !== null) {
        setEditName(recodeMappings[selectedMappingIndex]?.targetName || "");
        setEditLabel(recodeMappings[selectedMappingIndex]?.targetLabel || "");
      }
    }, [selectedMappingIndex, recodeMappings]);

    // Handler untuk menyimpan perubahan
    const handleSave = () => {
      if (selectedMappingIndex !== null) {
        onUpdateMapping(selectedMappingIndex, "targetName", editName);
        onUpdateMapping(selectedMappingIndex, "targetLabel", editLabel);
      }
    };

    return (
      <div>
        <div className="text-sm font-semibold mb-2">Mapping Variables:</div>

        <ul className="border rounded p-2 h-48 overflow-y-auto">
          {recodeMappings.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <li className="italic">No variables mapped yet</li>
            </div>
          ) : (
            recodeMappings.map((m, i) => (
              <li
                key={m.sourceVariable.tempId}
                className={`p-2 flex items-center gap-2 cursor-pointer rounded ${
                  selectedMappingIndex === i ? "bg-blue-100" : ""
                }`}
                onClick={() => onSelectMapping(i)}
              >
                <span>
                  {m.sourceVariable.name} --&gt; {m.targetName || "?"}
                </span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveMapping(m.sourceVariable);
                  }}
                >
                  🗑️
                </Button>
              </li>
            ))
          )}
        </ul>

        <div className="mt-4 flex flex-col gap-2 border rounded p-2">
          {selectedMappingIndex !== null && (
            <>
              <label className="text-sm font-medium">Name:</label>
              <Input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="bg-white"
                placeholder="Enter target variable name"
              />
              <label className="text-sm font-medium">Label:</label>
              <Input
                value={editLabel}
                onChange={(e) => setEditLabel(e.target.value)}
                className="bg-white"
                placeholder="Enter target variable label"
              />
              <Button
                onClick={handleSave}
                className="mt-2 w-full"
                variant="outline"
              >
                Apply
              </Button>
            </>
          )}
          {selectedMappingIndex === null && (
            <div className="text-gray-400 text-sm">
              Select a variable to edit output name/label
            </div>
          )}
        </div>
      </div>
    );
  }
);
VariableMappingEditor.displayName = "VariableMappingEditor";

export default VariableMappingEditor;
