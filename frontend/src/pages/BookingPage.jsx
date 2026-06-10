import BookingForm from '../components/BookingForm';

export default function BookingPage() {
  return (
    <div className="page-grid">
      <div>
        <p className="eyebrow">Customer Booking</p>
        <h1>Find your table</h1>
      </div>
      <BookingForm />
    </div>
  );
}
