    import z from 'zod'
    const Requirebody = z.object({
        name:z.string().min(3,"Name must be at least 3 characters").max(20,"Name must be at most 20 characters"),
        email:z.string().email("Invalid email address"),
        password:z.string().
                    min(8,"Password must be at least 8 characters")
                    .max(20,"Password must be at most 20 characters")
                    .regex(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])/,"Password must contain at least one letter, one number and one special character"),
    })
    export const loginBody = z.object({
        email:z.string().email("Invalid email address"),
        password:z.string().
                    min(8,"Password must be at least 8 characters")
                    .max(20,"Password must be at most 20 characters")
                    .regex(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])/,"Password must contain at least one letter, one number and one special character"),
    })
    export default Requirebody;