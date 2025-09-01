import React, { useState } from 'react';

const Node = ({ node, index, onUpdate }) => {
  const [position, setPosition] = useState(node.position);

  const handleDragEnd = (e) => {
    const newPosition = { x: e.target.x(), y: e.target.y() };
    setPosition(newPosition);
    const updatedNode = { ...node, position: newPosition };
    onUpdate((prevNodes) =>
      prevNodes.map((item, idx) => (idx === index ? updatedNode : item))
    );
  };

  return (
    <div
      draggable
      onDragEnd={handleDragEnd}
      style={{
        position: 'absolute',
        top: position.y,
        left: position.x,
        backgroundColor: node.color,
      }}
    >
      {node.text}
    </div>
  );
};

export default Node;