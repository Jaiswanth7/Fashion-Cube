import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import OutfitSuggestions from './OutfitSuggestions';

describe('OutfitSuggestions Component', () => {
    const mockOnGenerateMore = jest.fn();
    const mockOnSaveOutfit = jest.fn();

    const mockSuggestions = [
        {
            id: '1',
            title: 'Casual Outfit',
            type: 'casual',
            imagePath: '/images/outfit1.jpg',
            products: [
                { _id: 'p1', imagePath: '/images/product1.jpg' },
                { _id: 'p2', imagePath: '/images/product2.jpg' }
            ]
        },
        {
            id: '2',
            title: 'Formal Outfit',
            type: 'formal',
            imagePath: '/images/outfit2.jpg',
            products: [
                { _id: 'p3', imagePath: '/images/product3.jpg' }
            ]
        }
    ];

    test('renders outfit suggestions header', () => {
        render(
            <OutfitSuggestions
                suggestions={mockSuggestions}
                loading={false}
                onGenerateMore={mockOnGenerateMore}
                onSaveOutfit={mockOnSaveOutfit}
            />
        );

        expect(screen.getByText('Outfit Suggestions')).toBeInTheDocument();
        expect(screen.getByText(/combinations from your wardrobe/i)).toBeInTheDocument();
    });

    test('displays loading state when loading is true', () => {
        render(
            <OutfitSuggestions
                suggestions={[]}
                loading={true}
                onGenerateMore={mockOnGenerateMore}
                onSaveOutfit={mockOnSaveOutfit}
            />
        );

        expect(screen.getByText(/generating outfit ideas/i)).toBeInTheDocument();
    });

    test('displays empty state when no suggestions are available', () => {
        render(
            <OutfitSuggestions
                suggestions={[]}
                loading={false}
                onGenerateMore={mockOnGenerateMore}
                onSaveOutfit={mockOnSaveOutfit}
            />
        );

        expect(screen.getByText(/add more items to your wardrobe/i)).toBeInTheDocument();
    });

    test('renders correct number of outfit cards', () => {
        render(
            <OutfitSuggestions
                suggestions={mockSuggestions}
                loading={false}
                onGenerateMore={mockOnGenerateMore}
                onSaveOutfit={mockOnSaveOutfit}
            />
        );

        expect(screen.getByText('Casual Outfit')).toBeInTheDocument();
        expect(screen.getByText('Formal Outfit')).toBeInTheDocument();
    });

    test('calls onSaveOutfit when save button is clicked', () => {
        render(
            <OutfitSuggestions
                suggestions={mockSuggestions}
                loading={false}
                onGenerateMore={mockOnGenerateMore}
                onSaveOutfit={mockOnSaveOutfit}
            />
        );

        const saveButtons = screen.getAllByText(/save outfit/i);
        fireEvent.click(saveButtons[0]);

        expect(mockOnSaveOutfit).toHaveBeenCalledWith(mockSuggestions[0]);
    });
});
