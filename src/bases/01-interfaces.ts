
interface Address {
    street: string;
    city: string;
    state: string;
    zipcode: string;
    country: string;
    unit: string;
    monthsAtAddress: number;
    isCurrent: boolean;
}

interface Employment {
    company: string;
    occupation: string;
    salary: number;
    monthsAtEmployment: number;
    isCurrent: boolean;
    employmentType: string;
}

interface Applicant {
    firstName: string;
    lastName: string;
    age: number;
    dob: string;
    income_monthly: number;
    address?: Address;
    employment?: Employment;
}

const subject: Applicant = {
    firstName: "Jose",
    lastName: "Luis",
    age: 29,
    dob: "1996-05-14",
    income_monthly: 2500,
    address: {
        street: "123 Main St",
        city: "Springfield",
        state: "IL",
        zipcode: "62701",
        country: "USA",
        unit: "Apt 4B",
        monthsAtAddress: 18,
        isCurrent: true
    },
    employment: {
        company: "Tech Solutions",
        occupation: "Software Developer",
        salary: 85000,
        monthsAtEmployment: 24,
        isCurrent: true,
        employmentType: "Full-time"
    }
}

const subject2: Applicant = structuredClone(subject);
subject2.firstName = "Natacha";
subject2.lastName = "Sanchez";
subject2.employment!.company = "Task us";
console.log(subject);
console.log(subject2);