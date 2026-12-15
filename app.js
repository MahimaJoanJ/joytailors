import Keycloak from "keycloak-js";
//creating keycloak object (check the url,realm,clientID is crt as given in the keycloak)
const keycloak = new Keycloak({
    url: "http://localhost:8080",
    realm: "joytailors ",
    clientId: "joy"
});
//initializing keycloak
keycloak.init({
    onLoad: "check-sso",//onLoad-tells what the keycloak should do ...and aslo checks whether the user has already logged in(loginsession)
    pkceMethod: "S256"//PKCE-> Proof Key for Code Exchange..It is a security mechanism used with OAuth 2.0 Authorization Code Flow.(additional security check)

//.then()->runs aftre initilization
//.then() → Handles successful initialization.
//.catch() → Handles initialization failure.

}).then(() => {
    console.log("Keycloak initialized");
}).catch(error => {
    console.error("Keycloak error:", error);
});
//here's where html nd js communicate ..It searches HTML document for an element with this ID:login-btn
document.getElementById("login-btn").addEventListener("click", () => {   //.addEventListener -> listens when an event happens 
    keycloak.login();//keycloak login process starts ...redirects u to the keycloak login page 
});