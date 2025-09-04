import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircle } from '@fortawesome/free-solid-svg-icons';
import { MdRectangle } from 'react-icons/md';
import { FaSquareFull } from 'react-icons/fa';
import { IoTriangleSharp } from 'react-icons/io5';
import { useSelector, useDispatch } from "react-redux";
import { setSelectedShapeProperties } from "../../../../store/shapeProperties";

const ResizableIcon = ({ icon, color, initialSize, id }) => {
  const dispatch = useDispatch();

  const shapeOpacity = useSelector(state => {
    const shape = state.shapeProperties.properties.find(shape => shape.id === id);
    return shape ? shape.opacity : 100;
  });

  const shapeStroke = useSelector(state => {
    const shape = state.shapeProperties.properties.find(shape => shape.id === id);
    return shape ? shape.stroke : true;
  });

  const shapeStrokeColor = useSelector(state => {
    const shape = state.shapeProperties.properties.find(shape => shape.id === id);
    return shape ? shape.strokeColor : '#000000';
  });
  const [size, setSize] = useState(initialSize);

  useEffect(() => {
    dispatch(setSelectedShapeProperties(id));
  }, [dispatch, id]);

  const handleMouseDown = (e) => {
    const initialX = e.clientX;

    const handleMouseMove = (e) => {
      const newSize = size + (e.clientX - initialX);
      setSize(newSize > 20 ? newSize : 20);
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  const iconStyle = {
    fontSize: `${size}px`,
    cursor: 'nwse-resize',
    opacity: shapeOpacity / 100,
    border: shapeStroke ? `2px solid ${shapeStrokeColor}` : 'none',
    borderRadius: icon === 'circle' ? '50%' : '0%', // Ensure circular boundary for circles
    boxSizing: 'border-box' // Ensures border doesn’t increase size
  };

  return (
    <div style={{ display: 'inline-block', position: 'relative' }} onMouseDown={handleMouseDown}>
      {icon === 'circle' && (
        <FontAwesomeIcon style={iconStyle} color={color} icon={faCircle} />
      )}
      {icon === 'rectangle' && (
        <MdRectangle style={{ ...iconStyle, display: 'inline-block' }} color={color} />
      )}
      {icon === 'square' && (
        <FaSquareFull style={iconStyle} color={color} />
      )}
      {icon === 'triangle' && (
        <IoTriangleSharp style={iconStyle} color={color} />
      )}
    </div>
  );
};

export default ResizableIcon;
