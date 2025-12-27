const buses = [
  {
    source: "Hyderabad",
    destination: "Bangalore",
    name: "Rajdhani Express",
    type: "AC Sleeper",
    time: "7:00 PM",
    price: 850
  },
  {
    source: "Hyderabad",
    destination: "Bangalore",
    name: "VRL Travels",
    type: "Non-AC Sleeper",
    time: "8:30 PM",
    price: 620
  },
  {
    source: "Hyderabad",
    destination: "Chennai",
    name: "KKR Travels",
    type: "AC Sleeper",
    time: "9:30 PM",
    price: 820
  },
  {
    source: "Bangalore",
    destination: "Hyderabad",
    name: "Sri Balaji",
    type: "AC Sleeper",
    time: "11:00 PM",
    price: 870
  },
  {
    source: "Bangalore",
    destination: "Chennai",
    name: "KPN Travels",
    type: "Non-AC Sleeper",
    time: "9:00 PM",
    price: 580
  },
  {
    source: "Chennai",
    destination: "Hyderabad",
    name: "GreenLine",
    type: "AC Semi-Sleeper",
    time: "5:00 PM",
    price: 760
  },
  {
    source: "Hyderabad",
    destination: "Chennai",
    name: "TSRTC",
    type: "AC Semi-Sleeper",
    time: "5:30 PM",
    price: 780
  },
  {
    source: "Bangalore",
    destination: "Hyderabad",
    name: "Orange Travels",
    type: "AC Sleeper",
    time: "6:00 PM",
    price: 880
  },
  {
    source: "Chennai",
    destination: "Hyderabad",
    name: "VRL",
    type: "AC Sleeper",
    time: "6:00 PM",
    price: 790
  },
  {
    source: "Hyderabad",
    destination: "Bangalore",
    name: "SRS Travels",
    type: "Non-AC Sleeper",
    time: "5:30 PM",
    price: 610
  }
];

const trains = [
  {
    train_number: "TG101",
    name: "TravelGo Express",
    source: "Hyderabad",
    destination: "Delhi",
    departure_time: "08:00 AM",
    arrival_time: "08:00 PM",
    train_type: "AC",
    price: 1200
  },
  {
    train_number: "TG102",
    name: "Southern Line",
    source: "Chennai",
    destination: "Mumbai",
    departure_time: "06:00 AM",
    arrival_time: "06:00 PM",
    train_type: "Non-AC",
    price: 900
  },
  {
    train_number: "TG103",
    name: "Western Shatabdi",
    source: "Mumbai",
    destination: "Delhi",
    departure_time: "10:00 AM",
    arrival_time: "10:00 PM",
    train_type: "AC",
    price: 1400
  },
  {
    train_number: "TG104",
    name: "Central Superfast",
    source: "Hyderabad",
    destination: "Chennai",
    departure_time: "09:00 AM",
    arrival_time: "07:00 PM",
    train_type: "AC",
    price: 1100
  },
  {
    train_number: "TG105",
    name: "Coastal Express",
    source: "Chennai",
    destination: "Hyderabad",
    departure_time: "06:00 AM",
    arrival_time: "04:00 PM",
    train_type: "Non-AC",
    price: 950
  },
  {
    train_number: "TG106",
    name: "Deccan Queen",
    source: "Hyderabad",
    destination: "Mumbai",
    departure_time: "05:00 AM",
    arrival_time: "05:00 PM",
    train_type: "AC",
    price: 1250
  },
  {
    train_number: "TG107",
    name: "Bay Area Express",
    source: "Bangalore",
    destination: "Chennai",
    departure_time: "07:30 AM",
    arrival_time: "03:30 PM",
    train_type: "AC",
    price: 1000
  },
  {
    train_number: "TG108",
    name: "Silicon Route",
    source: "Bangalore",
    destination: "Hyderabad",
    departure_time: "08:15 AM",
    arrival_time: "06:00 PM",
    train_type: "AC",
    price: 1150
  },
  {
    train_number: "TG109",
    name: "Eastern Link",
    source: "Delhi",
    destination: "Chennai",
    departure_time: "07:00 AM",
    arrival_time: "09:00 PM",
    train_type: "Non-AC",
    price: 1350
  },
  {
    train_number: "TG110",
    name: "Golden Chariot",
    source: "Mumbai",
    destination: "Hyderabad",
    departure_time: "09:00 AM",
    arrival_time: "07:00 PM",
    train_type: "AC",
    price: 1300
  }
];
const hotels = [
  {
    name: "Taj Falaknuma Palace",
    location: "Hyderabad",
    pricePerNight: 25000,
    rating: 5,
    amenities: ["WiFi", "Pool", "Parking", "Restaurant"]
  },
  {
    name: "Novotel Hyderabad Convention Centre",
    location: "Hyderabad",
    pricePerNight: 7000,
    rating: 4,
    amenities: ["WiFi", "Pool", "Parking", "Gym"]
  },
  {
    name: "The Park Hyderabad",
    location: "Hyderabad",
    pricePerNight: 5500,
    rating: 3,
    amenities: ["WiFi", "Restaurant"]
  },
  {
    name: "ITC Grand Central",
    location: "Mumbai",
    pricePerNight: 12000,
    rating: 5,
    amenities: ["WiFi", "Pool", "Parking", "Spa"]
  },
  {
    name: "The Leela Palace",
    location: "Delhi",
    pricePerNight: 15000,
    rating: 5,
    amenities: ["WiFi", "Pool", "Parking", "Restaurant", "Spa"]
  },
  {
    name: "Ginger Hotel",
    location: "Mumbai",
    pricePerNight: 3000,
    rating: 3,
    amenities: ["WiFi", "Restaurant"]
  },
  {
    name: "The Grand Hotel",
    location: "Mumbai",
    pricePerNight: 4000,
    rating: 4,
    amenities: ["WiFi", "Parking"]
  },
  {
    name: "City Centre Inn",
    location: "Delhi",
    pricePerNight: 2500,
    rating: 3,
    amenities: ["WiFi"]
  },
  {
    name: "Green Leaf Hotel",
    location: "Chennai",
    pricePerNight: 3800,
    rating: 3,
    amenities: ["WiFi", "Pool"]
  },
  {
    name: "Fortune Select Trinity",
    location: "Bangalore",
    pricePerNight: 6000,
    rating: 4,
    amenities: ["WiFi", "Pool", "Parking"]
  }
];
const flights = [
  {
    airline: "IndiGo",
    from: "Hyderabad (HYD)",
    to: "Delhi (DEL)",
    departure: "06:00",
    arrival: "08:10",
    duration: "2h 10m",
    stops: "Non-stop",
    price: 4200,
    class: "Economy"
  },
  {
    airline: "Air India",
    from: "Bangalore (BLR)",
    to: "Mumbai (BOM)",
    departure: "07:15",
    arrival: "09:00",
    duration: "1h 45m",
    stops: "Non-stop",
    price: 3750,
    class: "Business"
  },
  {
    airline: "SpiceJet",
    from: "Chennai (MAA)",
    to: "Kolkata (CCU)",
    departure: "10:00",
    arrival: "12:25",
    duration: "2h 25m",
    stops: "Non-stop",
    price: 4900,
    class: "Economy"
  },
  {
    airline: "Vistara",
    from: "Delhi (DEL)",
    to: "Mumbai (BOM)",
    departure: "09:45",
    arrival: "11:50",
    duration: "2h 05m",
    stops: "Non-stop",
    price: 5100,
    class: "Premium Economy"
  },
  {
    airline: "Go First",
    from: "Mumbai (BOM)",
    to: "Bangalore (BLR)",
    departure: "12:00",
    arrival: "13:30",
    duration: "1h 30m",
    stops: "Non-stop",
    price: 3600,
    class: "Economy"
  },
  {
    airline: "AirAsia",
    from: "Hyderabad (HYD)",
    to: "Chennai (MAA)",
    departure: "15:00",
    arrival: "16:30",
    duration: "1h 30m",
    stops: "Non-stop",
    price: 3300,
    class: "Economy"
  },
  {
    airline: "Emirates",
    from: "Delhi (DEL)",
    to: "Dubai (DXB)",
    departure: "22:00",
    arrival: "00:30",
    duration: "3h 00m",
    stops: "Non-stop",
    price: 15800,
    class: "First Class"
  }
];


