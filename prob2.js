const users = [
    { name: "Alex", age: 17, isActive: true },
    { name: "Mark", age: 20, isActive: true },
    { name: "John", age: 25, isActive: false },
    { name: "David", age: 31, isActive: true },
    { name: "Sam", age: 16, isActive: true },
    { name: "Anna", age: 22, isActive: true }
]; 

const getUserStats = (users) => {
    const activeUsers = users.filter(user => user.isActive).length;
    const adultUsers = users.filter(user => user.isActive && user.age >= 18).length;
    const totalUsers = users.length;
    const averageAge = totalUsers
        ? users.reduce((sum, user) => sum + user.age, 0) / totalUsers
        : 0;
    return { activeUsers, adultUsers, averageAge };
};

console.log(getUserStats(users));