import { faker, type AirlineDefinition } from '@faker-js/faker';

export const data = Array.from(
    { length: 20 },
    () =>
        ({
            flightNumber: faker.airline.flightNumber(),
            departure: faker.location.city(),
            arrival: faker.location.city(),
            departureTime: faker.date.anytime(),
            arrivalTime: faker.date.anytime(),
            price: faker.finance.amount({ min: 100, max: 1000 }),
            seats: faker.number.int({ min: 1, max: 10 }),
            status: faker.helpers.arrayElement([
                'On Time',
                'Delayed',
                'Cancelled',
            ]),
        }) satisfies AirlineDefinition,
);

export type DataType = (typeof data)[number];
