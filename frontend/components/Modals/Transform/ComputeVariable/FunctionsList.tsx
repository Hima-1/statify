import React, { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FUNCTION_GROUPS } from "./reservedFunctionNames";

interface FunctionsListProps {
  onFunctionSelect: (func: string) => void;
}

export const FunctionsList: React.FC<FunctionsListProps> = ({
  onFunctionSelect,
}) => {
  const [selectedGroup, setSelectedGroup] = useState("All");

  const renderFunctions = () => {
    if (selectedGroup === "All") {
      return Object.entries(FUNCTION_GROUPS).map(([group, functions]) => (
        <div key={group} className="mb-3">
          <div className="font-medium text-xs text-gray-700 mb-1">{group}</div>
          <div className="space-y-1">
            {Object.entries(functions).map(([funcName, funcSignature]) => (
              <div
                key={funcName}
                className="pl-2 py-1 text-xs hover:bg-blue-100 cursor-pointer rounded flex flex-col"
                onClick={() => onFunctionSelect(`${funcName}(`)}
              >
                <span className="font-normal text-black-600">
                  {funcSignature}
                </span>
                {/* <span className="text-gray-500 text-[10px] ml-1">
                  Click to insert
                </span> */}
              </div>
            ))}
          </div>
        </div>
      ));
    }

    const functions =
      FUNCTION_GROUPS[selectedGroup as keyof typeof FUNCTION_GROUPS] || {};
    return (
      <div className="space-y-1">
        {Object.entries(functions).map(([funcName, funcSignature]) => (
          <div
            key={funcName}
            className="py-1 px-2 text-xs hover:bg-blue-100 cursor-pointer rounded flex flex-col"
            onClick={() => onFunctionSelect(`${funcName}(`)}
          >
            <span className="font-medium text-blue-600">{funcSignature}</span>
            <span className="text-gray-500 text-[10px] ml-1">
              Click to insert
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col">
      <Select value={selectedGroup} onValueChange={setSelectedGroup}>
        <SelectTrigger className="w-full bg-white text-xs">
          <SelectValue placeholder="Select a function group" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="All" className="text-xs">
            All
          </SelectItem>
          {Object.keys(FUNCTION_GROUPS).map((group) => (
            <SelectItem key={group} value={group} className="text-xs">
              {group}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="mt-2 border rounded bg-white h-[250px] md:h-[300px] lg:h-[350px]">
        <ScrollArea className="h-full p-2">{renderFunctions()}</ScrollArea>
      </div>
    </div>
  );
};
