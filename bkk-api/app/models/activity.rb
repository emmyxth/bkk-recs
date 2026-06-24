class Activity < ApplicationRecord
    has_many_attached :images

    validates :name, presence: true
    validates :description, presence: true
    validates :link, presence: true, format: { with: URI::DEFAULT_PARSER.make_regexp(%w[http https]), message: "must be a valid URL" }
    validate :tags_are_valid

    VALIDATED_TAGS = %w[go eat do].freeze

    private

    def tags_are_valid
        return if tags.blank? || (tags - VALIDATED_TAGS).empty?

        errors.add(:tags, "must be one of: #{VALIDATED_TAGS.join(', ')}")
    end
end
