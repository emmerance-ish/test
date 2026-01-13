
describe('Environment setup verification',() => {
test('Node.js is working', () => {
    expect(typeof process.version).toBe('string');
});
test('Basic math operations', () =>{
    expect(2 +2).toBe(4);

});
test('Es modules are working', () =>{
    const testFunction = () => 'Es modules work!';
    expect(testFunction()).toBe('Es modules work!');
});

});
