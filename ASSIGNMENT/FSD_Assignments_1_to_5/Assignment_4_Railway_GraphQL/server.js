const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema, GraphQLError } = require('graphql');

const app = express();

const schema = buildSchema(`
  enum SeatClass {
    SLEEPER
    AC_3
    AC_2
  }

  type Train {
    id: ID!
    trainNumber: String!
    name: String!
    source: String!
    destination: String!
    availableSeats: Int!
  }

  type Passenger {
    id: ID!
    name: String!
    age: Int!
    bookings: [Booking!]!
  }

  type Booking {
    pnr: ID!
    train: Train!
    passenger: Passenger!
    seatClass: SeatClass!
    status: String!
  }

  input BookingInput {
    trainId: ID!
    passengerId: ID!
    seatClass: SeatClass!
  }

  type Query {
    searchTrains(source: String!, destination: String!): [Train!]!
    bookingByPNR(pnr: ID!): Booking
  }

  type Mutation {
    bookTicket(input: BookingInput!): Booking!
    cancelTicket(pnr: ID!): Booking!
  }
`);

const trains = [
  { id: 'T1', trainNumber: '12001', name: 'Shatabdi Express', source: 'Delhi', destination: 'Lucknow', availableSeats: 3 },
  { id: 'T2', trainNumber: '12430', name: 'Lucknow Mail', source: 'Delhi', destination: 'Lucknow', availableSeats: 2 },
  { id: 'T3', trainNumber: '12002', name: 'Intercity Express', source: 'Lucknow', destination: 'Kanpur', availableSeats: 4 }
];

const passengers = [
  { id: 'P1', name: 'Aman', age: 21 },
  { id: 'P2', name: 'Riya', age: 20 },
  { id: 'P3', name: 'Rahul', age: 23 }
];

const bookings = [];
let nextPNR = 100001;

const root = {
  searchTrains: ({ source, destination }) =>
    trains.filter(t => t.source.toLowerCase() === source.toLowerCase() &&
      t.destination.toLowerCase() === destination.toLowerCase()),

  bookingByPNR: ({ pnr }) => bookings.find(b => b.pnr === String(pnr)) || null,

  bookTicket: ({ input }) => {
    const train = trains.find(t => t.id === String(input.trainId));
    const passenger = passengers.find(p => p.id === String(input.passengerId));

    if (!train) throw new GraphQLError('Train not found.');
    if (!passenger) throw new GraphQLError('Passenger not found.');
    if (train.availableSeats <= 0) throw new GraphQLError('No seats available on this train.');

    train.availableSeats -= 1;
    const booking = {
      pnr: String(nextPNR++),
      trainId: train.id,
      passengerId: passenger.id,
      seatClass: input.seatClass,
      status: 'CONFIRMED'
    };
    bookings.push(booking);
    return booking;
  },

  cancelTicket: ({ pnr }) => {
    const booking = bookings.find(b => b.pnr === String(pnr));
    if (!booking) throw new GraphQLError('Booking/PNR not found.');
    if (booking.status === 'CANCELLED') throw new GraphQLError('Ticket is already cancelled.');

    booking.status = 'CANCELLED';
    const train = trains.find(t => t.id === booking.trainId);
    if (train) train.availableSeats += 1;
    return booking;
  }
};

// Resolve nested objects in Booking and Passenger.
const resolvers = {
  Booking: {
    train: booking => trains.find(t => t.id === booking.trainId),
    passenger: booking => passengers.find(p => p.id === booking.passengerId)
  },
  Passenger: {
    bookings: passenger => bookings.filter(b => b.passengerId === passenger.id)
  }
};

app.use('/graphql', graphqlHTTP({
  schema,
  rootValue: root,
  graphiql: true,
  customFormatErrorFn: error => ({ message: error.message })
}));

// Attach nested field resolvers supported by graphql-js schema.
const bookingType = schema.getType('Booking');
bookingType.getFields().train.resolve = resolvers.Booking.train;
bookingType.getFields().passenger.resolve = resolvers.Booking.passenger;
schema.getType('Passenger').getFields().bookings.resolve = resolvers.Passenger.bookings;

app.listen(4004, () => console.log('Railway GraphQL API: http://localhost:4004/graphql'));
