# Review: Photobooth capture flow

## Goal
Audit the `capturePhoto` function and the subsequent controls panel display logic in `src/pages/photobooth.astro`.

## Acceptance Criteria
1. Confirm that `capturePhoto` correctly identifies when all shots are taken and triggers the UI transition.
2. Ensure no JS errors exist that would stop the `else` block in `capturePhoto` from executing.
3. Validate that `controlsPanel.classList.remove('hidden')` is applied to an element that is not hidden by other CSS or JS.

## Current Code Snippet
```javascript
  async function capturePhoto() {
    if (state.currentShot >= state.totalShots) return;
    
    // ... flash, canvas draw ...
    
    state.photos.push(tempCanvas.toDataURL('image/png'));
    state.currentShot++;
    updateShotCounter();
    
    if (state.currentShot < state.totalShots) {
      await showCountdown();
    } else {
      console.log('Finished capturing, showing controls panel');
      captureBtn.classList.add('hidden');
      shotCounter.classList.add('hidden');
      controlsPanel.classList.remove('hidden');
      switchTab('frame');
    }
  }
```
