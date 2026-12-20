import { LightningElement, track } from 'lwc';

export default class FirstLWCcomponent extends LightningElement {
    fullname = "zero to hero in LWC"
    title = "aura"

    changeHandler(event){
        this.title = event.target.value
        //when ever we are accessing a property inside the class, we need to use 'this.propertyname'
    }

    @track address ={
        city: 'Hyderabad',
        postcode: '500032',
        country: 'India'
    }

    trackHandler(event){
        this.address.city = event.target.value   
    }
}