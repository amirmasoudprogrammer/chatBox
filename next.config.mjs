/** @type {import('next').NextConfig} */
const nextConfig = {
    reactCompiler: true, // تنظیم فعلی خودت
    images: {
        domains: ['i.imgur.com'], // اضافه کردن دامنه مجاز برای next/image
    },
};

export default nextConfig;
