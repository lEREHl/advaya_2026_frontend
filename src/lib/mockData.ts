// ─── Canonical Data Contract (locked at Hour 1) ──────────────────────────────
// All three devs agreed on this shape. Do NOT change field names.

export interface StatusUpdate {
  status: string;
  location: string;
  timestamp: number;
}

export interface CropBatch {
  batchId: number;
  farmer: string;
  cropName: string;
  quantity: string;
  location: string;
  price: string; // wei as string
  status: string;
  timestamp: number;
  statusHistory: StatusUpdate[];
}

export const MOCK_HISTORY: StatusUpdate[] = [
  { status: "Harvested",       location: "Coorg, Karnataka",   timestamp: 1711984000 },
  { status: "In Transit",      location: "Mysore Hub",         timestamp: 1711994000 },
  { status: "At Warehouse",    location: "Bengaluru Cold Store",timestamp: 1712004000 },
  { status: "Out for Delivery",location: "Rt Nagar, Bengaluru",timestamp: 1712014000 },
];

export const MOCK_BATCH: CropBatch = {
  batchId: 1,
  farmer: "0xABC123def456abc123def456abc123def456abc1",
  cropName: "Organic Coffee",
  quantity: "500 kg",
  location: "Coorg, Karnataka",
  price: "1000000000000000000", // 1 ETH in wei
  status: "Out for Delivery",
  timestamp: 1711984000,
  statusHistory: MOCK_HISTORY,
};
