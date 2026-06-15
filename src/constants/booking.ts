export enum BookingStatus {
  UPCOMING = 'upcoming',
  ONGOING = 'ongoing',
  ENDED = 'ended',
  CANCELLED = 'cancelled',
}

export enum CancelledReason {
  USER = 'user',
  TIMEOUT = 'timeout',
}

export const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  [BookingStatus.UPCOMING]: '待开始',
  [BookingStatus.ONGOING]: '进行中',
  [BookingStatus.ENDED]: '已结束',
  [BookingStatus.CANCELLED]: '已取消',
};

export const CANCELLED_REASON_LABELS: Record<CancelledReason, string> = {
  [CancelledReason.USER]: '已取消',
  [CancelledReason.TIMEOUT]: '超时释放',
};

export const BOOKING_STATUS_COLORS: Record<BookingStatus, string> = {
  [BookingStatus.UPCOMING]: 'blue',
  [BookingStatus.ONGOING]: 'green',
  [BookingStatus.ENDED]: 'default',
  [BookingStatus.CANCELLED]: 'red',
};

export const CANCELLED_REASON_COLORS: Record<CancelledReason, string> = {
  [CancelledReason.USER]: 'red',
  [CancelledReason.TIMEOUT]: 'orange',
};

export const CHECKIN_TIMEOUT_MINUTES = 15;

export const BOOKING_STATUS_ORDER: BookingStatus[] = [
  BookingStatus.ONGOING,
  BookingStatus.UPCOMING,
  BookingStatus.ENDED,
  BookingStatus.CANCELLED,
];

export const BOOKING_MUTABLE_STATUSES = [
  BookingStatus.UPCOMING,
  BookingStatus.ONGOING,
];
