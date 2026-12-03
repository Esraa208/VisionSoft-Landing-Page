export function DeliveryBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <img
        src={`${import.meta.env.BASE_URL}delivery-bg.jpg`}
        alt=""
        className="photo-bg absolute inset-0 h-full w-full object-cover"
      />
      <div className="photo-veil absolute inset-0" />
    </div>
  )
}

