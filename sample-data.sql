-- Sample data creation functions
-- Run this AFTER you have real users in your auth.users table

-- Function to create sample data for a user
CREATE OR REPLACE FUNCTION create_sample_data_for_user(user_uuid UUID, user_email TEXT)
RETURNS VOID AS $$
DECLARE
    checking_account_id UUID;
    savings_account_id UUID;
    investment_account_id UUID;
BEGIN
    -- Create user profile
    INSERT INTO user_profiles (id, email, first_name, last_name, kyc_status)
    VALUES (user_uuid, user_email, 'John', 'Doe', 'verified')
    ON CONFLICT (id) DO NOTHING;

    -- Create checking account
    INSERT INTO accounts (user_id, account_type, account_number, balance, currency)
    VALUES (user_uuid, 'checking', 'CHK' || substr(user_uuid::text, 1, 8), 5420.50, 'USD')
    RETURNING id INTO checking_account_id;

    -- Create savings account
    INSERT INTO accounts (user_id, account_type, account_number, balance, currency)
    VALUES (user_uuid, 'savings', 'SAV' || substr(user_uuid::text, 1, 8), 15750.00, 'USD')
    RETURNING id INTO savings_account_id;

    -- Create investment account
    INSERT INTO accounts (user_id, account_type, account_number, balance, currency)
    VALUES (user_uuid, 'investment', 'INV' || substr(user_uuid::text, 1, 8), 28450.75, 'USD')
    RETURNING id INTO investment_account_id;

    -- Create sample transactions
    INSERT INTO transactions (from_account_id, to_account_id, amount, transaction_type, status, description)
    VALUES 
        (NULL, checking_account_id, 5420.50, 'deposit', 'completed', 'Initial deposit'),
        (NULL, savings_account_id, 15750.00, 'deposit', 'completed', 'Savings deposit'),
        (NULL, investment_account_id, 28450.75, 'deposit', 'completed', 'Investment deposit'),
        (checking_account_id, savings_account_id, 1000.00, 'transfer', 'completed', 'Transfer to savings'),
        (checking_account_id, NULL, 125.50, 'withdrawal', 'completed', 'Grocery store purchase');

    -- Create sample investments
    INSERT INTO investments (user_id, account_id, investment_type, symbol, quantity, purchase_price, current_price)
    VALUES 
        (user_uuid, investment_account_id, 'stocks', 'AAPL', 10, 150.00, 155.50),
        (user_uuid, investment_account_id, 'stocks', 'GOOGL', 5, 2800.00, 2750.00),
        (user_uuid, investment_account_id, 'crypto', 'BTC', 0.5, 45000.00, 42000.00);

    -- Create sample notifications
    INSERT INTO notifications (user_id, title, message, type)
    VALUES 
        (user_uuid, 'Welcome to Flowbit!', 'Your account has been successfully created.', 'system'),
        (user_uuid, 'Transaction Completed', 'Your transfer of $1,000.00 has been completed.', 'transaction'),
        (user_uuid, 'Investment Update', 'Your portfolio has been updated with new holdings.', 'investment');

END;
$$ LANGUAGE plpgsql;

-- To use this function, call it with a real user ID:
-- SELECT create_sample_data_for_user('your-actual-user-uuid-here', 'user@example.com');

-- Alternative: Create sample data for the currently authenticated user
CREATE OR REPLACE FUNCTION create_sample_data_for_current_user()
RETURNS VOID AS $$
DECLARE
    current_user_id UUID;
    current_user_email TEXT;
BEGIN
    -- Get current user info
    SELECT auth.uid(), auth.email() INTO current_user_id, current_user_email;
    
    IF current_user_id IS NULL THEN
        RAISE EXCEPTION 'No authenticated user found';
    END IF;
    
    -- Create sample data for current user
    PERFORM create_sample_data_for_user(current_user_id, current_user_email);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant execute permission to authenticated users
GRANT EXECUTE ON FUNCTION create_sample_data_for_current_user() TO authenticated;
