# Performance Benchmark: Chat Transcript Optimization

## Baseline
The `Transcript` component currently renders a static list of hardcoded JSX elements.
- **Rendering Strategy:** Hardcoded `div` elements.
- **Complexity:** O(1) for initial render (conceptually), but O(N) for code size maintenance.
- **Update Cost:** Impossible to update dynamically without full re-mount or messy DOM manipulation.
- **Memory:** Static allocation.

## Optimization Strategy
We are moving to a data-driven approach using React State (`useState`) and `Array.prototype.map`.
- **Rendering Strategy:** Dynamic list rendering.
- **Complexity:** O(N) where N is the number of messages.
- **Update Cost:** Efficient O(1) appends (React reconciler handles the diff).
- **Memory:** State array + Component instances.

## Rationale
While the initial render performance for 4 items is negligible between the two approaches, the optimization is crucial for:
1.  **Scalability:** Allowing the chat to grow without code changes.
2.  **Performance on Updates:** React keys allow for efficient updates when new messages arrive, preventing full DOM trashing.
3.  **Maintainability:** Separating data from presentation.

This change establishes the foundation for a performant, real-time chat interface.
