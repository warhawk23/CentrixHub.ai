import React, { useState } from 'react'
import styled from 'styled-components'
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

const WrapPopup = styled.div`
font-family : Roboto;
background : white;
border : 1px solid lightgrey;
padding : 8px;
font-size: small;
border-radius: 8px;
`;
const Update= styled.div`
color : #10898F;
padding: 4px;
&:hover{
background: rgba(16, 137, 143, 0.1);
cursor: pointer;
}
`;
const Duplicate= styled.div`
color : #10898F;
padding: 4px;
&:hover{
background: rgba(16, 137, 143, 0.1);
cursor: pointer;
}
`;
const Delete= styled.div`
color : #C72C88;
padding: 4px;
&:hover{
background: rgba(199, 44, 136, 0.1);
cursor: pointer;
}

`;
const Icons= styled.img`
padding-right : 7px;
`;


const EllipsisPopup = ({ fieldId,
    fieldValue,
     handleFieldSelect,
      sethideEllipsis,
       setFields,
       fields,
        setUpdatedValue }) => {
  function handleUpdate(fieldId) {
    const field = fields.find((field) => field.uniqueId === fieldId);
  
    if (field) {
      setUpdatedValue(field.title); // Update the state with the title
      console.log('Updated Value:', field.title);
    } else {
      console.log('Field not found or title is undefined');
    }
    sethideEllipsis(false)
    handleFieldSelect(fieldValue)
  }
  function handleDuplicate(fieldId) {
    const field = fields.find((field) => field.uniqueId === fieldId);

    if (field) {
      const newField = {
        ...field,
        uniqueId: crypto.randomUUID(), // Generate a new uniqueId
      };

      // Update the fieldOptions state with the duplicated field
      setFields((prevOptions) => [...prevOptions, newField]);

      console.log('Field duplicated:', newField);
    } else {
      console.log('Field not found');
    }

    sethideEllipsis(false);
  }
  function handleDelete(fieldId) {
    const staticFields = fields.filter((field) => field.id >= 1 && field.id <= 8);
    const filteredFields = fields.filter(
      (field) => field.id >= 9 && field.uniqueId !== fieldId
    );
  
    // Update the fields state
    setFields([...staticFields, ...filteredFields]);
  
    // Log the updated fields for debugging
    console.log("Filtered fields:", [...staticFields, ...filteredFields]);
  
    // Hide the popup
    sethideEllipsis(false);
  }
  console.log('set fields',setFields)
  console.log('fields',fields)
  
  return (
    <>
     <WrapPopup>
        <Update onClick={() => handleUpdate(fieldId)}><Icons src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editUpdate.svg" alt="update" height={13} />Edit/Update</Update>
        <Duplicate onClick={()=>handleDuplicate(fieldId)}> <Icons src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Duplicate.svg" alt="duplicate" height={13} />Duplicate</Duplicate>
        <Delete onClick={()=>handleDelete(fieldId)}> <Icons src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Delete.svg" alt="delete" height={13} />Delete</Delete>
     </WrapPopup>
    </>
  )
}

export default EllipsisPopup
