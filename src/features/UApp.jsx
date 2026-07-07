import '/src/styles/UApp.css';

function UApp(){
    return(
        <div id="container">
            <div id="info_div">
                <p id="description">
                WIUC - Resource Finder is a web app that shows vacant
                lecture halls during certain periods and allows course representatives to book any of these halls for lectures.
                </p>
            </div>
            <div id="sign">
                <h2>Sign In</h2>
                    <form>
                        <div><input type="text" name="user" id="user" required placeholder='Username' /><span><svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><g fill="none" stroke="currentColor" strokeWidth={1.5}><circle cx={12} cy={6} r={4}></circle><path strokeLinecap="round" d="M19.998 18q.002-.246.002-.5c0-2.485-3.582-4.5-8-4.5s-8 2.015-8 4.5S4 22 12 22c2.231 0 3.84-.157 5-.437"></path></g></svg></span></div>
                        <div><input type="password" name='passcode' id='passcode' placeholder='Password' required/><span><svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><path fill="currentColor" d="m10 17l-4-4l1.41-1.41L10 14.17l6.59-6.59L18 9m-6-8L3 5v6c0 5.55 3.84 10.74 9 12c5.16-1.26 9-6.45 9-12V5z"></path></svg></span></div>
                        <button>sign in</button>
                    </form>
            </div>
        </div>
    )
}

export default UApp