import React from "react"

export const RabbitSender = () => {
    React.useEffect(() => {
        const url = `http://localhost:8080`;
        try {
            fetch(url, {
                method: 'GET',
            }).then(response => {
                response.json().then(data => {
                    console.log(data)
                })
            },
                reject => {
                    console.log(reject)
                })
        }
        catch (e) {
            console.log(e)
        };
    }, [])
    return <div>
        Sending a message
    </div>
}