import React from "react";

interface CalculatorProps {
  onButtonClick: (value: string) => void;
}

export const Calculator: React.FC<CalculatorProps> = ({ onButtonClick }) => {
  const buttons = [
    ["+", "<", ">", "7", "8", "9"],
    ["-", "<=", ">=", "4", "5", "6"],
    ["*", "==", "\u2260", "1", "2", "3"],
    ["/", "&", "|", "0", "."],
    ["^", "~", "(", ")", "Delete", ""],
  ];

  const handleClick = (value: string) => {
    if (value === "Delete") {
      onButtonClick("");
    } else if (value === "~") {
      onButtonClick("~");
    } else if (value === "^") {
      onButtonClick("^");
    } else if (value === "\u2260" || value === "≠") {
      onButtonClick("≠");
    } else {
      onButtonClick(value);
    }
  };

  return (
    <div className="flex items-center justify-center">
      <div className="grid grid-cols-6 gap-1">
        {buttons.map((row, rowIndex) => (
          <React.Fragment key={rowIndex}>
            {row.map((button, colIndex) => {
              if (button === "0" && rowIndex === 3 && colIndex === 3) {
                return (
                  <button
                    key={`${rowIndex}-${colIndex}`}
                    onClick={() => handleClick(button)}
                    className={`
                      px-1 md:px-2 py-1 text-xs
                      bg-white hover:bg-gray-100
                      border border-[#999999]
                      active:border-t-[#666666]
                      active:border-l-[#666666]
                      active:border-b-white
                      active:border-r-white
                      rounded-md
                      col-span-2
                      min-h-[24px] md:min-h-[28px]
                    `}
                    style={{ gridColumn: "span 2 / span 2" }}
                  >
                    {button}
                  </button>
                );
              } else if (
                button === "Delete" &&
                rowIndex === 4 &&
                colIndex === 4
              ) {
                return (
                  <button
                    key={`${rowIndex}-${colIndex}`}
                    onClick={() => handleClick(button)}
                    className={`
                      px-1 md:px-2 py-1 text-xs
                      bg-white hover:bg-gray-100
                      border border-[#999999]
                      active:border-t-[#666666]
                      active:border-l-[#666666]
                      active:border-b-white
                      active:border-r-white
                      rounded-md
                      col-span-2
                      min-h-[24px] md:min-h-[28px]
                    `}
                    style={{ gridColumn: "span 2 / span 2" }}
                  >
                    {button}
                  </button>
                );
              } else if (button && !(rowIndex === 4 && colIndex === 5)) {
                return (
                  <button
                    key={`${rowIndex}-${colIndex}`}
                    onClick={() => handleClick(button)}
                    className={`
                      px-1 md:px-2 py-1 text-xs
                      bg-white hover:bg-gray-100
                      border border-[#999999]
                      active:border-t-[#666666]
                      active:border-l-[#666666]
                      active:border-b-white
                      active:border-r-white
                      rounded-md
                      min-h-[24px] md:min-h-[28px]
                    `}
                  >
                    {button === "\u2260" ? "≠" : button}
                  </button>
                );
              } else {
                return <div key={`${rowIndex}-${colIndex}`} />;
              }
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
