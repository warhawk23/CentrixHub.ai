import React, { useState } from "react";
import styled from "styled-components";

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;
const Popup = styled.div`
  position: absolute;
  top: 22px;
  right: 0%;
  background-color: rgba(0, 0, 0, 0.8);
  padding: 4px;
  border-radius: 4px;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);

  .popupImg {
    transition: background-color 0.3s ease;
    border-radius: 2px;
    position: relative; /* To position the tooltip relative to the image */
  }

  .popupImg:hover {
    background-color: #9c1763;
  }
`;
const TooltipWrapper = styled.div`
  position: relative; /* Required for positioning the tooltip */
  display: inline-block;

  /* Tooltip Styles */
  &::after {
    content: attr(data-tooltip); /* Content from data-tooltip attribute */
    position: absolute;
    top: 124%; /* Position the tooltip below the element */
    left: -50%;
    background-color: black; /* Tooltip background */
    color: #fff; /* Tooltip text color */
    padding: 8px 12px;
    border-radius: 4px;
    font-size: 12px;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.2s ease;
    white-space: nowrap; /* Prevent text wrapping */
    z-index: 100;
  }

  &::before {
    content: "";
    position: absolute;
    top: 110%; /* Position the arrow just below the tooltip */
    left: 50%; /* Center the arrow with the tooltip */
    transform: translateX(-50%);
    border-left: 5px solid transparent;
    border-right: 5px solid transparent;
    border-bottom: 5px solid black; /* Arrow color matches tooltip background */
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.2s ease;
    z-index: 100;
  }

  &:hover::after,
  &:hover::before {
    opacity: 1;
    visibility: visible;
  }
`;

const TableHeader = styled.th`
  background-color: #ffecf7;
  color: #333;
  padding: 2px 8px;
  font-weight: bold;
  font-size: medium;
  border: 1px solid #979797;
  width: ${(props) =>
    props.name === "Name"
      ? "144px"
      : props.name === "Subtotal"
      ? "94px"
      : props.name === "QTY"
      ? "81px"
      : props.name === "Price"
      ? "81px"
      : "32px"};
`;

const TableData = styled.td`
  border: 1px solid #979797;
  text-align: right;
  padding: 2px 8px;
`;
const EditableInput = styled.input`
  width: 100%;
  border: none;
  background: transparent;
  outline: none; /* Remove default outline */
  /* &:focus {
    outline: ${(props) => (props.isHeader ? "0.5px solid #C72C88" : "none")};
  } */
`;
const EditableInputHeader = styled.input`
  width: 98%;
  border: none;
  outline: none; /* Remove default outline */
  font-size: medium;
  font-weight: bold;
  background-color: transparent;
`;

const TableComponent = ({ onClick, index, activeIndex, setDroppedItems, droppedItems, setCopiedItems, setCutItem, handleDuplicate, isCopied, valuee, isCut }) => {
  const [tableData, setTableData] = useState([
        { Name: "", Price: "", QTY: "", Subtotal: "" },
        { Name: "", Price: "", QTY: "", Subtotal: "" },
        { Name: "", Price: "", QTY: "", Subtotal: "" },
        { Name: "", Price: "", QTY: "", Subtotal: "" },
        { Name: "", Price: "", QTY: "", Subtotal: "" },
        { Name: "", Price: "", QTY: "", Subtotal: "" },
      ]
    );
      const [columns, setColumns] = useState(
        ["Name", "Price", "QTY", "Subtotal"]
      );
  const handleChange = (rowIndex, field, value) => {
    setTableData((prevData) =>
      prevData.map((row, i) =>
        i === rowIndex ? { ...row, [field]: value } : row
      )
    );
  };
  const handleHeaderChange = (index, newValue) => {
    setColumns((prevColumns) => {
      const updatedColumns = [...prevColumns];
      updatedColumns[index] = newValue;
      return updatedColumns;
    });
  };
  const handleAddRowAbove = (index) => {
    setTableData((prevData)=>{
      const newRow = {Name: "", Price: "", QTY: "", Subtotal:""}
      return [newRow, ...prevData]
    })
  };
  const handleAddRowBelow = (index) => {
    setTableData((prevData)=>{
      const newRow = {Name: "", Price: "", QTY: "", Subtotal:""}
      return [...prevData , newRow]
    })
  };
  const handleAddColumnBefore = () => {
    const newColumnName = `${columns.length + 1}`; // Unique column name
    
    setColumns((prevColumns) => [newColumnName, ...prevColumns]); // Add column at the end
  
    setTableData((prevData) =>
      prevData.map((row) => ({
        [newColumnName]: "", // Add an empty value for the new column at the end
        ...row,
      }))
    );
  };
  const handleAddColumnAfter =()=>{
    const newColumnName = `${columns.length + 1}`; // Unique column name
    
    setColumns((prevColumns) => [...prevColumns, newColumnName]); // Add column at the end
    setTableData((prevData) =>
      prevData.map((row) => ({
        ...row,
        [newColumnName]: "", // Add an empty value for the new column at the end
      }))
    );
  }
  const handleMinusColumnAfter =()=>{
    setColumns((prevData) => {
      if (prevData.length > 0) {
        return prevData.slice(0, -1); // Remove the last row
      }
      return prevData; // Return the same data if no rows are left
    });
    
  }
  const handleMinusRowBelow = () => {
    setTableData((prevData) => {
      if (prevData.length > 0) {
        return prevData.slice(0, -1); // Remove the last row
      }
      return prevData; // Return the same data if no rows are left
    });
  };
  const handleAddHeader =()=>{
    setTableData((prevData)=>{
      const newRow = {Name: "", Price: "", QTY: "", Subtotal:"", isHeader: true, // Identifier to apply styles
      }
      return [...prevData , newRow]
    })
  }
  const handleDelete = (index, value) => {
    let filter = droppedItems.filter((v, i) => i !== index);
    setDroppedItems(filter);
  }
  const handleCopy = (index, value) => {
    setDroppedItems((prevItems) => {
      const copiedCount = prevItems.filter((item) => item.isCopied).length + 1;
  
      const itemToCopy = {
        ...prevItems[index],
        id: Date.now(),
        isCopied: true,
        copiedIndex: copiedCount,
        value: {
          ...(value || {}),
        }
      };
  
      setCopiedItems(itemToCopy); // Save the copied item

      return prevItems;
    });
  };
  const handleCut = (index, value, text) => {
    setDroppedItems((prevItems) => {
      const cutCount = prevItems.filter((item) => item.isCut).length + 1;
  
      const itemToCut = {
          ...prevItems[index],
          id: Date.now(),
          isCut: true,
        cutIndex: cutCount,
          value: {
            ...(value || {}),
          }  
};
setCutItem(itemToCut); // Save the cut item
      return prevItems.filter((_, i) => i !== index); // Remove the item from the list
    })
  }
  console.log('values are', valuee)

  return (
    <div style={{display:'flex', flexDirection:'column', alignItems:'center'}}>
    {activeIndex === index && (
                      <Popup
                        style={{
                          position: 'static',
                          width: '326px',
                          marginBottom: '-12px',
                        }}
                      >
                        <TooltipWrapper
                        onClick={()=>handleAddRowAbove(index)}
                          data-tooltip="AddRowAbove"
                        >
                          <img
                            className="popupImg"
                            src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/AddRowAbove.svg"
                            alt="AddRowAbove"
                          />
                        </TooltipWrapper>
                        <TooltipWrapper
                        onClick={()=>handleAddRowBelow(index)}
                          data-tooltip="AddRowBelow"
                        >
                          <img
                            className="popupImg"
                            src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/AddRowBelow.svg"
                            alt="AddRowBelow"
                          />
                        </TooltipWrapper>
                        <TooltipWrapper
                        onClick={()=>handleAddColumnBefore(index)}
                          data-tooltip="AddColumnBefore"
                        >
                          <img
                            className="popupImg"
                            src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/AddColumnBefore.svg"
                            alt="AddColumnBefore"
                          />
                        </TooltipWrapper>
                        <TooltipWrapper
                        onClick={()=>handleAddColumnAfter(index)}
                          data-tooltip="AddColumnAfter"
                        >
                          <img
                            className="popupImg"
                            src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/AddColumnAfter.svg"
                            alt="AddColumnAfter"
                          />
                        </TooltipWrapper>
                        <TooltipWrapper
                        onClick={()=>handleAddHeader(index)}
                          data-tooltip="SectionHeader"
                        >
                          <img
                            className="popupImg"
                            src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Section+header.svg"
                            alt="SectionHeader"
                          />
                        </TooltipWrapper>
                        <TooltipWrapper
                        onClick={()=>handleMinusRowBelow(index)}
                          data-tooltip="MinusRowBelow"
                        >
                          <img
                            className="popupImg"
                            src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/MinusRowBelow.svg"
                            alt="MinusRowBelow"
                          />
                        </TooltipWrapper>
                        <TooltipWrapper
                        onClick={()=>handleMinusColumnAfter(index)}
                          data-tooltip="MinusColumnAfter"
                        >
                          <img
                            className="popupImg"
                            src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/MinusColumnAfter.svg"
                            alt="MinusColumnAfter"
                          />
                        </TooltipWrapper>
                        <TooltipWrapper
                          data-tooltip="Copy & Link"
                        >
                          <img
                            className="popupImg"
                            src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/attachmentIcon+(2).svg"
                            alt="Attachment"
                          />
                        </TooltipWrapper>
                        <TooltipWrapper
                        onClick={()=>handleCut(index, tableData, "table")}
                          data-tooltip="Cut (Ctrl+X)"
                        >
                          <img
                            className="popupImg"
                            src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/scissorIcon.svg"
                            alt="Scissor"
                          />
                        </TooltipWrapper>
                        <TooltipWrapper data-tooltip="Properties">
                          <img
                            className="popupImg"
                            src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/toolIcon.svg"
                            alt="Properties"
                          />
                        </TooltipWrapper>
                        <TooltipWrapper
                        onClick={()=>handleCopy(index, tableData)}
                          data-tooltip="Copy"                       >
                          <img
                            className="popupImg"
                            src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/copyIconn.svg"
                            alt="Copy"
                          />
                        </TooltipWrapper>

                        <TooltipWrapper
                        onClick={()=>handleDuplicate(index)}
                          data-tooltip="Duplicate"
                        >
                          <img
                            className="popupImg"
                            src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/duplicateIcon.svg"
                            alt="Duplicate"
                          />
                        </TooltipWrapper>
                        <TooltipWrapper
                        onClick={()=>handleDelete(index)}
                        data-tooltip="Delete">
                          <img
                            className="popupImg"
                            src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/dustbinIcon.svg"
                            alt="Delete"
                          />
                        </TooltipWrapper>
                      </Popup>
                    )}
                    {isCopied || isCut? (
                      <Table onClick={onClick}>
                      <thead style={{visibility: 'hidden'}}>
                        <tr>
                          {columns.map((colName, index) => (
                            <TableHeader
                            style={{border: 'none'}} key={index} name={colName} >
                            {!(colName === "Name" || colName === "Price" || colName === "QTY" || colName === "Subtotal" ) ? (
                <EditableInputHeader
                  type="text"
                  value={colName || valuee[index]}
                  name={colName}
                  onChange={(e) => handleHeaderChange(index, e.target.value)}
                />
                ) : (
                <span>{colName}</span>
                )}
                    </TableHeader>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {tableData.map((row, rowIndex) => (
                          <tr key={rowIndex} style={{ backgroundColor: rowIndex === 0 ? '#ffecf7' : 'white' }}>
                            {columns.map((colName, colIndex) => (
                              <TableData
                                key={colIndex}
                                isHead={row.isHeader}
                                style={{
                                  background: row.isHeader ? "#ffecf7" : "",
                                }}
                              >
                                <EditableInput
                                  ColName={colName === "Name"}
                                  isHeader={row.isHeader}
                                  style={{
                                    fontWeight: row.isHeader ? "bold": rowIndex === 0 ?"bold" : "normal",
                                    fontSize: row.isHeader ? "medium" : rowIndex === 0 ? "medium" : "small",
                                  }}
                                  value={row[colName] || valuee[rowIndex][colName] || ""}
                                  onChange={(e) =>
                                    handleChange(rowIndex, colName, e.target.value)
                                  }
                                />
                              </TableData>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                    )
                    :(
                      <Table onClick={onClick}>
      <thead style={{visibility: 'hidden'}}>
        <tr>
          {columns.map((colName, index) => (
            <TableHeader style={{border: 'none'}} key={index} name={colName} >
            {!(colName === "Name" || colName === "Price" || colName === "QTY" || colName === "Subtotal" ) ? (
<EditableInputHeader
  type="text"
  value={colName}
  name={colName}
  onChange={(e) => handleHeaderChange(index, e.target.value)}
/>
) : (
<span>{colName}</span>
)}
            
    </TableHeader>
          ))}
        </tr >
      </thead>
      <tbody>
        {tableData.map((row, rowIndex) => (
          <tr key={rowIndex} style={{ backgroundColor: rowIndex === 0 ? '#ffecf7' : 'white' }}>
            {columns.map((colName, colIndex) => (
              <TableData
                key={colIndex}
                isHead={row.isHeader}
                style={{
                  background: row.isHeader ? "#ffecf7" : "",
                }}
              >
                <EditableInput
                  ColName={colName === "Name"}
                  isHeader={row.isHeader}
                  style={{
                    fontWeight: row.isHeader ? "bold": rowIndex === 0 ?"bold" : "normal",
                    fontSize: row.isHeader ? "medium" : rowIndex === 0 ? "medium" : "small",
                  }}
                  value={row[colName] || ""}
                  onChange={(e) =>
                    handleChange(rowIndex, colName, e.target.value)
                  }
                />
              </TableData>
            ))}
          </tr>
        ))}
      </tbody>
    </Table>
                    )}
    
    </div>
  );
};

export default TableComponent;
