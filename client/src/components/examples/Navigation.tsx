import Navigation from '../Navigation';

export default function NavigationExample() {
  return (
    <Navigation 
      onBookAppointment={() => console.log('Book appointment clicked')}
    />
  );
}
