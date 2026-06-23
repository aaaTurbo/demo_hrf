export default () => ({
    rest: {
        providers: [
            {name: "CDEK", method: "POST", url: "http://local-cdek-mock:3000/offer"},
            {name: "Boxberry", method: "GET", url: "http://local-boxberry-mock:3000/offer"}
        ]
    }
})