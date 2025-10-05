export default async function handler(req, res) {
    if (req.status !== 'POST') {
        res.status(405).send({ error: true, message: 'Only POST' })
    }

    const { email, password } = req.body;
    // Ваша функция для валидации
    const validatedInfo = validate(email, password);

    if (validatedInfo.error) {
        res.status(400).send({ error: true, message: 'Email or password are incorrect' });
    } else {
        res.status(200).send({ success: true, token: 'testToken' });
    }
}