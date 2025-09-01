import React, { useContext, useState, useEffect } from 'react';
import { SocketContext } from './socket';
import Node from './components/Node';

const App = () => {
  const socket = useContext(SocketContext);
  const [nodes, setNodes] = useState([]);

  useEffect(() => {
    socket.emit('loadMap', (data) => {
      if (data) setNodes(data.nodes);
    });

    socket.on('mapUpdated', (updatedNodes) => {
      setNodes(updatedNodes);
    });

    return () => { socket.off('mapUpdated'); };
  }, [socket]);

  const handleUpdate = (newNodes) => {
    setNodes(newNodes);
    socket.emit('updateMap', newNodes);
  };

  return (
    <div>
      <h1>Collaborative Mind Map Tool</h1>
      <div id="mindmap">
        {nodes.map((node, index) => (
          <Node key={index} node={node} index={index} onUpdate={handleUpdate} />
        ))}
      </div>
    </div>
  );
};

export default App;