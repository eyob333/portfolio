import gsap from 'gsap';

function updateConfig(configObj, filename = 'config.json') {
  const blob = new Blob([JSON.stringify(configObj, null, 2) + '\n'], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}


function trackXHover(element, onMove, onLeave) {
  if (!element || typeof onMove !== 'function') return;

  let isHovering = false; // Tracks state to trigger onLeave only once

  function handleMouseMove(e) {
    const rect = element.getBoundingClientRect();

    // Strict hover check inside viewport bounds
    const isInside = 
      e.clientX >= rect.left && 
      e.clientX <= rect.right && 
      e.clientY >= rect.top && 
      e.clientY <= rect.bottom;

    if (isInside) {
      isHovering = true;

      // Calculate relative X position
      const localX = e.clientX - rect.left;
      const rawX = localX / rect.width;
      
      // Clamp (0 to 1), scale to 13 steps, and round
      const normalizedX = Math.round(Math.max(0, Math.min(1, rawX)) * 12);

      onMove(normalizedX);
    } else if (isHovering) {
      // Triggered only on the frame the mouse crosses outside
      isHovering = false;
      if (typeof onLeave === 'function') {
        onLeave();
      }
    }
  }

  window.addEventListener('mousemove', handleMouseMove);

  return function destroy() {
    window.removeEventListener('mousemove', handleMouseMove);
  };
}

function setInstanceH(ele, keyX = 0, keyY = 0, sca=-1){
  
  let tempS = sca == -1 ? gsap.getProperty(ele, 'scale') : sca;
  gsap.set(ele, { x:keyX, y:keyY, scale:tempS  } )
}




export {trackXHover, updateConfig, setInstanceH}