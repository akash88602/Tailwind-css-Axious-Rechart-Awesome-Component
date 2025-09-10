
import PriceOption from '../PriceOption/PriceOption';


const PriceOptions = () => {
  const Options = [
   {
    "id": 1,
    "name": "Basic Plan",
    "price": 25,
    "currency": "USD",
    "billing_cycle": "monthly",
    "features": [
      "Access to gym equipment",
      "Locker facility",
      "Free water station",
      "1 fitness assessment",
      "Access during staffed hours",
      "Mobile app workout tracking",
      "Basic cardio zone access",
      "Discount on first protein shake",
      "Weekly progress tracking",
      "Access to stretching area"
    ]
  },
  {
    "id": 2,
    "name": "Standard Plan",
    "price": 45,
    "currency": "USD",
    "billing_cycle": "monthly",
    "features": [
      "Access to gym equipment",
      "Locker facility",
      "Group fitness classes",
      "2 personal training sessions",
      "Free Wi-Fi",
      "Body composition analysis",
      "Access to strength training zone",
      "Discount on protein shakes & supplements",
      "Unlimited treadmill & cycle usage",
      "Priority locker assignment"
    ]
  },
  {
    "id": 3,
    "name": "Premium Plan",
    "price": 70,
    "currency": "USD",
    "billing_cycle": "monthly",
    "features": [
      "24/7 gym access",
      "Unlimited group fitness classes",
      "4 personal training sessions",
      "Sauna & steam room access",
      "Nutritional guidance",
      "Priority customer support",
      "Access to yoga & pilates studio",
      "Free guest pass (1 per month)",
      "Advanced workout analytics in app",
      "Massage chair access"
    ]
  },
  {
    "id": 4,
    "name": "Annual Membership",
    "price": 500,
    "currency": "USD",
    "billing_cycle": "yearly",
    "features": [
      "All Premium Plan benefits",
      "Discounted annual price",
      "Free gym merchandise kit",
      "One guest pass per month",
      "Exclusive member events & workshops",
      "Free diet consultation twice a year",
      "Priority booking for fitness classes",
      "Loyalty rewards program",
      "Complimentary health check-up yearly",
      "Dedicated member hotline"
    ]
  },
  {
    "id": 5,
    "name": "Student Plan",
    "price": 20,
    "currency": "USD",
    "billing_cycle": "monthly",
    "features": [
      "Access to gym equipment",
      "Free study-friendly lounge area",
      "Locker facility",
      "2 free group classes per week",
      "Discounted protein shakes",
      "Wi-Fi access",
      "Exam season stress-relief classes",
      "Student-only workshops",
      "Fitness tips for young athletes",
      "Flexible membership freeze during exams"
    ]
  },
  {
    "id": 6,
    "name": "Family Plan",
    "price": 120,
    "currency": "USD",
    "billing_cycle": "monthly",
    "features": [
      "Access for up to 4 family members",
      "Shared locker room",
      "Free family yoga class weekly",
      "Discount on kids’ fitness programs",
      "Access to swimming pool",
      "Free water for all members",
      "Group family fitness challenge",
      "Monthly health consultation",
      "Flexible time slots",
      "Discounted extra family members"
    ]
  },
  {
    "id": 7,
    "name": "Couple Plan",
    "price": 80,
    "currency": "USD",
    "billing_cycle": "monthly",
    "features": [
      "Access for 2 adults",
      "Private couple workout sessions",
      "2 personal training sessions shared",
      "Free guest passes (2 per month)",
      "Couple yoga classes",
      "Discount on spa treatments",
      "Sauna & steam room access",
      "Nutrition guidance for couples",
      "Exclusive couple fitness challenges",
      "Romantic fitness events monthly"
    ]
  },
  {
    "id": 8,
    "name": "Corporate Wellness Plan",
    "price": 300,
    "currency": "USD",
    "billing_cycle": "monthly",
    "features": [
      "Access for up to 10 employees",
      "Dedicated corporate coach",
      "On-site fitness workshops",
      "Stress management programs",
      "Free diet consultations",
      "Monthly health reports",
      "Team-building fitness activities",
      "Discount on spa & massage",
      "Access to online corporate portal",
      "Flexible billing for companies"
    ]
  },
  {
    "id": 9,
    "name": "VIP Elite Plan",
    "price": 150,
    "currency": "USD",
    "billing_cycle": "monthly",
    "features": [
      "Unlimited 24/7 access",
      "Dedicated personal trainer (weekly sessions)",
      "Private training room",
      "VIP lounge access",
      "Complimentary supplements monthly",
      "Priority class booking",
      "Free spa & massage",
      "Free valet parking",
      "Custom workout & diet plan",
      "Access to exclusive VIP events"
    ]
  },
  {
    "id": 10,
    "name": "Day Pass",
    "price": 10,
    "currency": "USD",
    "billing_cycle": "per_day",
    "features": [
      "Full-day access to gym equipment",
      "Locker facility",
      "Access to one group class",
      "Free water station",
      "Access during staffed hours",
      "Free towel service",
      "Trial access to sauna",
      "Discount on upgrade to membership",
      "Free consultation with trainer",
      "Mobile app limited access"
    ]
  }
  ];

  return (
    <div className='grid md:grid-cols-3 gap-8 m-2'>
      {
        Options.map(option => <PriceOption key={Options .id} option={option} />)
      }
    </div>
  );
}

export default PriceOptions;
