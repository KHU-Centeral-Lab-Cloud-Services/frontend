import Form from "@/components/common/form"
import { Input } from "@/components/common/input"

export default function SignInPage() {
    const handleSignInSubmit = () => {

    }

    return (
        <div>
            <Form onSubmit={handleSignInSubmit}>
                <Input name="email" />
            </Form>
        </div>
    )
}