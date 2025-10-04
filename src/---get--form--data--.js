/**
 * 1. e.target.[name of input field].value
 * 2. use form action and formData in the action handle. formData.get('name of the input field')
 * 
 * 3. handle all controlled field on one state object const [formData, setFormData]=useState({
 * name: '', 
 * password: '',
 * phone: '',
 * })
 * 
 * 4. uncontrolled using useRef
 */