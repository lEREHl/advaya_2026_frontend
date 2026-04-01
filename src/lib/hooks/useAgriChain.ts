// ─── Read Hooks — Dev 3 fills after Hour 11 ──────────────────────────────────
// Currently returns mock data so Dev 2's UI works immediately.
import { MOCK_BATCH, MOCK_HISTORY } from '../mockData'
import type { CropBatch, StatusUpdate } from '../mockData'

/**
 * useBatch — reads getBatch(batchId) from contract.
 * TODO (Dev 3): replace with wagmi useReadContract after Hour 11.
 */
export function useBatch(_batchId: number): { data: CropBatch | null; isLoading: boolean } {
  // TODO: swap mock with: useReadContract({ address: CONTRACT_ADDRESS, abi: CONTRACT_ABI, functionName: 'getBatch', args: [_batchId] })
  return { data: MOCK_BATCH, isLoading: false }
}

/**
 * useStatusHistory — reads getStatusHistory(batchId) from contract.
 * TODO (Dev 3): replace with wagmi useReadContract after Hour 11.
 */
export function useStatusHistory(_batchId: number): { data: StatusUpdate[]; isLoading: boolean } {
  // TODO: swap mock with: useReadContract({ ... functionName: 'getStatusHistory', args: [_batchId] })
  return { data: MOCK_HISTORY, isLoading: false }
}
