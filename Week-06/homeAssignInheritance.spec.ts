//step 1:  Implement the `WebComponent` Base Class 
export class WebComponent {

    selector: string;

    constructor(selector: string) {
        this.selector = selector;
    }

    click(): void {
        console.log(`Clicking on the component: ${this.selector}`);
    }

    focus(): void {
        console.log(`Focusing on the component: ${this.selector}`);
    }
}

// Step 2: Create Button Child Class
export class Button extends WebComponent {

    override click(): void {
        super.click();
        console.log(`Button clicked: ${this.selector}`);
    }
}

// Step 3: Create TextInput Child Class
export class TextInput extends WebComponent {

    value: string = "";

    enterText(text: string): void {
        this.value = text;
        console.log(`Entering text "${this.value}" into: ${this.selector}`);
    }
}

// Step 4: Test the Components
export function testComponents(): void {

    // Create Button object
    const loginButton = new Button("#login");

    // Create TextInput object
    const usernameInput = new TextInput("#username");

    // Perform actions
    loginButton.click();
    loginButton.focus();

    usernameInput.enterText("Shanthosh");
    usernameInput.focus();
}

// Call the function
testComponents();