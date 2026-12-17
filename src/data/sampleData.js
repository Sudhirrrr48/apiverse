export const sampleJsonObjects = {
  user: `{
  "id": 1,
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "role": "Student",
  "skills": ["JavaScript", "React", "APIs"],
  "isActive": true
}`,
  product: `{
  "id": 101,
  "name": "Wireless Keyboard",
  "price": 2499,
  "category": "Electronics",
  "inStock": true,
  "tags": ["workspace", "accessory"]
}`,
  apiResponse: `{
  "status": 200,
  "message": "Users fetched successfully",
  "data": [
    { "id": 1, "name": "Rahul" },
    { "id": 2, "name": "Priya" }
  ],
  "meta": {
    "count": 2,
    "cached": false
  }
}`,
  nested: `{
  "user": {
    "name": "Rahul",
    "age": 21,
    "address": {
      "city": "Mumbai",
      "country": "India"
    },
    "skills": ["JavaScript", "React"]
  }
}`,
};

export const requestBuilderPresets = [
  {
    label: "Example: Read 3 quotes",
    method: "GET",
    url: "https://dummyjson.com/quotes?limit=3",
    headers: '{\n  "Accept": "application/json"\n}',
    body: "",
  },
  {
    label: "Example: Read one quote",
    method: "GET",
    url: "https://dummyjson.com/quotes/1",
    headers: '{\n  "Accept": "application/json"\n}',
    body: "",
  },
  {
    label: "Example: Add a new post",
    method: "POST",
    url: "https://jsonplaceholder.typicode.com/posts",
    headers: '{\n  "Content-Type": "application/json"\n}',
    body: '{\n  "title": "Hello from APIverse",\n  "body": "This is a demo request.",\n  "userId": 1\n}',
  },
  {
    label: "Example: Read 3 products",
    method: "GET",
    url: "https://dummyjson.com/products?limit=3",
    headers: '{\n  "Accept": "application/json"\n}',
    body: "",
  },
];
