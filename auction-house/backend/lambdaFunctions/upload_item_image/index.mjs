import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

const s3 = new S3Client();

export const handler = async (event) => {
    try {
        const { imageBase64, fileName } = JSON.parse(event.body);

        const bucketName = 'YOUR_BUCKET_NAME';
        const buffer = Buffer.from(imageBase64, 'base64');

        const params = {
            Bucket: bucketName,
            Key: `images/${fileName}`,  // Path within the bucket
            Body: buffer,
            ContentEncoding: 'base64',  // Required for base64 encoding
            ContentType: 'image/jpeg'   // Adjust MIME type as needed
        };

        // Use AWS SDK v3's PutObjectCommand to upload the image
        const command = new PutObjectCommand(params);
        await s3.send(command);

        const imageUrl = `https://${bucketName}.s3.amazonaws.com/images/${fileName}`;

        return {
            statusCode: 200,
            body: JSON.stringify({ imageUrl }),
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Credentials": true,
            }
        };
    } catch (error) {
        console.error('Error uploading image:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Failed to upload image" }),
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Credentials": true,
            }
        };
    }
};
