# Assignment 4 – Railway Ticket Booking GraphQL API

## Run
```bash
npm install
npm start
```
Open GraphiQL at `http://localhost:4004/graphql`.

## Sample queries

Search trains:
```graphql
{
  searchTrains(source: "Delhi", destination: "Lucknow") {
    id trainNumber name availableSeats
  }
}
```

Book a ticket:
```graphql
mutation {
  bookTicket(input: {
    trainId: "T1",
    passengerId: "P1",
    seatClass: AC_3
  }) {
    pnr status seatClass
    train { name availableSeats }
    passenger { name age }
  }
}
```

Fetch nested booking:
```graphql
{
  bookingByPNR(pnr: "100001") {
    pnr status seatClass
    train { trainNumber name source destination availableSeats }
    passenger { name age bookings { pnr status } }
  }
}
```

Cancel ticket:
```graphql
mutation {
  cancelTicket(pnr: "100001") {
    pnr status
    train { name availableSeats }
  }
}
```

Sample data is in memory; restarting the server resets bookings and seat counts.
