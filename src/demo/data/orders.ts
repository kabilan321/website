import type { Address, Order } from './types'

const homeAddress: Address = {
  id: 'addr-1',
  fullName: 'Demo Customer',
  phone: '9876543210',
  line1: 'Flat 12B, Green Meadows Apartments',
  line2: '2nd Cross, Main Road',
  landmark: 'Near the community park',
  city: 'Bengaluru',
  state: 'Karnataka',
  pincode: '560001',
  isDefault: true,
}

/** Three mock orders for the account area and order tracking. */
export const mockOrders: Order[] = [
  {
    id: 'EZ104521',
    placedOn: '2026-11-10',
    status: 'Processing',
    items: [
      {
        productSlug: 'water-labs-filtered-shower-head',
        name: 'Water Labs Filtered Shower Head',
        division: 'aqua',
        variant: 'Chrome',
        quantity: 2,
        price: 2499,
      },
    ],
    subtotal: 4998,
    discount: 500,
    shipping: 0,
    total: 4498,
    paymentMethod: 'UPI',
    address: homeAddress,
    timeline: [
      { step: 'Ordered', date: '2026-11-10' },
      { step: 'Packed', date: null },
      { step: 'Shipped', date: null },
      { step: 'Out for delivery', date: null },
      { step: 'Delivered', date: null },
    ],
    courier: 'Blue Dart',
    trackingNumber: 'LX0000104521',
    email: 'demo@ecozynth.example',
    phone: '9876543210',
  },
  {
    id: 'EZ103877',
    placedOn: '2026-11-04',
    status: 'Shipped',
    items: [
      {
        productSlug: 'water-labs-tap-filter',
        name: 'Water Labs Tap Filter',
        division: 'aqua',
        quantity: 1,
        price: 1299,
      },
      {
        productSlug: 'shower-filter-refill-cartridge',
        name: 'Shower Filter Refill Cartridge',
        division: 'aqua',
        quantity: 1,
        price: 699,
      },
    ],
    subtotal: 1998,
    discount: 0,
    shipping: 0,
    total: 1998,
    paymentMethod: 'Card',
    address: homeAddress,
    timeline: [
      { step: 'Ordered', date: '2026-11-04' },
      { step: 'Packed', date: '2026-11-05' },
      { step: 'Shipped', date: '2026-11-06' },
      { step: 'Out for delivery', date: null },
      { step: 'Delivered', date: null },
    ],
    courier: 'Blue Dart',
    trackingNumber: 'LX0000103877',
    email: 'demo@ecozynth.example',
    phone: '9876543210',
  },
  {
    id: 'EZ102310',
    placedOn: '2026-10-18',
    status: 'Delivered',
    items: [
      {
        productSlug: 'dcal-vitamin-c-shower-filter',
        name: "D'cal Vitamin C Shower Filter",
        division: 'aqua',
        quantity: 1,
        price: 1799,
      },
    ],
    subtotal: 1799,
    discount: 0,
    shipping: 0,
    total: 1799,
    paymentMethod: 'Cash on Delivery',
    address: homeAddress,
    timeline: [
      { step: 'Ordered', date: '2026-10-18' },
      { step: 'Packed', date: '2026-10-19' },
      { step: 'Shipped', date: '2026-10-19' },
      { step: 'Out for delivery', date: '2026-10-22' },
      { step: 'Delivered', date: '2026-10-22' },
    ],
    courier: 'Delhivery',
    trackingNumber: 'DC0000102310',
    email: 'demo@ecozynth.example',
    phone: '9876543210',
  },
]

export const getMockOrder = (id: string): Order | undefined =>
  mockOrders.find((order) => order.id.toUpperCase() === id.trim().toUpperCase())

export const defaultAddress = homeAddress

/** Product photo for an order line (preview products only; real orders will carry their own image). */
const orderItemImages: Record<string, string> = {
  'water-labs-filtered-shower-head': '/images/demo-products/shower-head.jpg',
  'water-labs-tap-filter': '/images/demo-products/tap-filter.jpg',
  'shower-filter-refill-cartridge': '/images/demo-products/filter-cartridge.jpg',
  'dcal-vitamin-c-shower-filter': '/images/demo-products/shower-filter.jpg',
  'ez-soft-1000-automatic-water-softener': '/images/demo-products/water-softener.jpg',
}
export const orderItemImage = (productSlug: string): string | undefined =>
  orderItemImages[productSlug]

export type MockServiceRequest = {
  id: string
  type: string
  product: string
  /** ISO dates. */
  raisedOn: string
  visitOn?: string
  status: 'Open' | 'Scheduled' | 'Closed'
}

export const mockServiceRequests: MockServiceRequest[] = [
  {
    id: 'SR-552019',
    type: 'Cartridge replacement',
    product: 'Water Labs Filtered Shower Head',
    raisedOn: '2026-11-12',
    status: 'Open',
  },
  {
    id: 'SR-441870',
    type: 'Installation',
    product: 'EZ Soft 1000 Automatic Water Softener',
    raisedOn: '2026-10-20',
    visitOn: '2026-12-23',
    status: 'Scheduled',
  },
  {
    id: 'SR-310044',
    type: 'Repair',
    product: "D'cal Vitamin C Shower Filter",
    raisedOn: '2026-09-02',
    status: 'Closed',
  },
]

export type MockWarranty = { id: string; product: string; until: string; active: boolean }

export const mockWarranties: MockWarranty[] = [
  {
    id: 'WR-284113',
    product: 'EZ Soft 1000 Automatic Water Softener',
    until: '2028-03-14',
    active: true,
  },
  {
    id: 'WR-190552',
    product: 'Water Labs Tap Filter',
    until: '2026-05-05',
    active: false,
  },
]
