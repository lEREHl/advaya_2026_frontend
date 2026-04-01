// ─── Write Hooks — Dev 3 fills after Hour 13 ─────────────────────────────────
// Currently mocks the write operations with console.log.
// TODO (Dev 3): replace each mock fn with wagmi useWriteContract wrappers.

/**
 * useRegisterBatch — wraps registerBatch(cropName, quantity, location, price).
 */
export function useRegisterBatch() {
  const registerBatch = async (cropName: string, quantity: string, location: string, priceEth: string) => {
    // TODO: useWriteContract({ address, abi, functionName: 'registerBatch', value: parseEther(priceEth) })
    console.log('[mock] registerBatch →', { cropName, quantity, location, priceEth })
    return { batchId: 42 }
  }
  return { registerBatch, isPending: false }
}

/**
 * useUpdateStatus — wraps updateStatus(batchId, newStatus, location).
 */
export function useUpdateStatus() {
  const updateStatus = async (batchId: number, newStatus: string, location: string) => {
    // TODO: useWriteContract({ address, abi, functionName: 'updateStatus', args: [batchId, statusEnum, location] })
    console.log('[mock] updateStatus →', { batchId, newStatus, location })
  }
  return { updateStatus, isPending: false }
}

/**
 * useCompleteDelivery — wraps completeDelivery(batchId).
 */
export function useCompleteDelivery() {
  const completeDelivery = async (batchId: number) => {
    // TODO: useWriteContract({ address, abi, functionName: 'completeDelivery', args: [batchId] })
    console.log('[mock] completeDelivery →', { batchId })
  }
  return { completeDelivery, isPending: false }
}
